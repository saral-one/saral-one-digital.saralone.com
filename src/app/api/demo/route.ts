import { NextResponse } from "next/server";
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
        name: parsed.data.name,
        contact: parsed.data.contact,
        businessName: parsed.data.businessName,
        businessType: parsed.data.businessType,
        locations: parsed.data.locations,
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your trial request right now. Please try again or contact Saral One at https://saralone.com/contact.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your Saral Digital trial request has been submitted.",
    });
  } catch {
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
