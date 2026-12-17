import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { retryCrmLeadOutbox } from "@/lib/crm-leads";

export async function POST(request: Request) {
  const retrySecret = process.env.CRM_RETRY_SECRET;
  if (!retrySecret) {
    return NextResponse.json(
      { ok: false, error: "CRM retry endpoint is not configured." },
      { status: 503 }
    );
  }

  const authorization = request.headers.get("authorization") ?? "";
  const providedSecret = authorization.startsWith("Bearer ")
    ? authorization.slice("Bearer ".length)
    : "";
  const expectedBuffer = Buffer.from(retrySecret);
  const providedBuffer = Buffer.from(providedSecret);
  if (
    expectedBuffer.length !== providedBuffer.length ||
    !timingSafeEqual(expectedBuffer, providedBuffer)
  ) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const result = await retryCrmLeadOutbox();
    return NextResponse.json({ ok: true, ...result });
  } catch {
    console.error("[crm-leads] Retry batch could not be completed");
    return NextResponse.json(
      { ok: false, error: "CRM retry batch failed." },
      { status: 500 }
    );
  }
}
