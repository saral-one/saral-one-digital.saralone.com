import { NextResponse } from "next/server";
import {
  claimDemoSubmission,
  markDemoSubmissionFailed,
  markDemoSubmissionSucceeded,
  type DemoSubmissionClaim,
} from "@/lib/db";
import {
  createCrmLeadPayload,
  queueAndSyncCrmLead,
} from "@/lib/crm-leads";
import { demoEnquirySchema } from "@/lib/demo-schema";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = demoEnquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot check: silently reject automated spam submissions
  if (parsed.data.websiteHoneypot && parsed.data.websiteHoneypot.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.DEMO_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        integrationPending: true,
        error:
          "The trial enquiry webhook is not configured yet in this environment. Please contact Saral One directly at https://saralone.com/contact.",
      },
      { status: 503 }
    );
  }

  const rawIdempotencyKey = request.headers.get("Idempotency-Key")?.trim();
  const idempotencyKey =
    rawIdempotencyKey && rawIdempotencyKey.length <= 200
      ? rawIdempotencyKey
      : undefined;
  const externalId = createCrmLeadPayload(
    parsed.data,
    idempotencyKey
  ).externalId;
  let submissionClaim: DemoSubmissionClaim | null = null;

  try {
    submissionClaim = await claimDemoSubmission(
      externalId,
      Date.now(),
      Date.now() + 5 * 60 * 1_000
    );
  } catch (error) {
    console.error("[demo] Submission idempotency could not be persisted", {
      externalId,
      errorType: error instanceof Error ? error.name : "UnknownError",
    });
  }

  if (submissionClaim === "processing") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "This trial request is already being processed. Please wait for confirmation before retrying.",
      },
      { status: 409 }
    );
  }

  if (submissionClaim === "succeeded") {
    await queueCrmLeadWithoutFailing(parsed.data, idempotencyKey, externalId);
    return NextResponse.json({
      ok: true,
      message: "Thank you. Your Saral Digital trial request has been submitted.",
    });
  }

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (process.env.DEMO_WEBHOOK_SECRET) {
      headers["X-Webhook-Secret"] = process.env.DEMO_WEBHOOK_SECRET;
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        product: "Saral Digital",
        source: "digital.saralone.com",
        submittedAt: new Date().toISOString(),
        fullName: parsed.data.name,
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        contact: parsed.data.email || parsed.data.phone,
        companyName: parsed.data.businessName,
        businessName: parsed.data.businessName,
        message: parsed.data.message,
        remark: [
          `Business type: ${parsed.data.businessType}`,
          `Locations: ${parsed.data.locations}`,
        ].join("\n"),
        businessType: parsed.data.businessType,
        locations: parsed.data.locations,
      }),
    });
    const webhookResponse: unknown = upstream.ok
      ? await upstream.json()
      : null;
    const webhookReportedFailure =
      webhookResponse !== null &&
      typeof webhookResponse === "object" &&
      "success" in webhookResponse &&
      webhookResponse.success === false;

    if (!upstream.ok || webhookReportedFailure) {
      if (submissionClaim === "claimed") {
        await markDemoSubmissionFailed(externalId).catch(() => {
          console.error("[demo] Could not release failed submission claim", {
            externalId,
          });
        });
      }
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your trial request right now. Please try again or contact Saral One at https://saralone.com/contact.",
        },
        { status: 502 }
      );
    }

    if (submissionClaim === "claimed") {
      await markDemoSubmissionSucceeded(externalId).catch(() => {
        console.error("[demo] Could not persist successful submission claim", {
          externalId,
        });
      });
    }

    await queueCrmLeadWithoutFailing(
      parsed.data,
      idempotencyKey,
      externalId
    );

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your Saral Digital trial request has been submitted.",
    });
  } catch {
    if (submissionClaim === "claimed") {
      await markDemoSubmissionFailed(externalId).catch(() => {
        console.error("[demo] Could not release failed submission claim", {
          externalId,
        });
      });
    }
    return NextResponse.json(
      {
        ok: false,
        error:
          "A network error occurred while submitting your request. Please try again or visit https://saralone.com/contact.",
      },
      { status: 502 }
    );
  }
}

async function queueCrmLeadWithoutFailing(
  input: Parameters<typeof queueAndSyncCrmLead>[0],
  idempotencyKey: string | undefined,
  externalId: string
): Promise<void> {
  try {
    await queueAndSyncCrmLead(input, idempotencyKey);
  } catch (error) {
    console.error("[demo] CRM lead could not be queued for sync", {
      externalId,
      errorType: error instanceof Error ? error.name : "UnknownError",
    });
  }
}
