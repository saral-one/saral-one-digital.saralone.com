import { createHash } from "node:crypto";
import {
  claimCrmLeadOutboxEntry,
  enqueueCrmLead,
  getCrmLeadOutboxEntry,
  listDueCrmLeadOutboxEntries,
  markCrmLeadOutboxDuplicate,
  markCrmLeadOutboxFailed,
  markCrmLeadOutboxSynced,
} from "@/lib/db";
import type { DemoEnquiryInput } from "@/lib/demo-schema";
import { z } from "zod";

const REQUEST_TIMEOUT_MS = 8_000;
const CLAIM_LEASE_MS = 60_000;
const MAX_RETRY_DELAY_MS = 24 * 60 * 60 * 1_000;

export function createCrmLeadPayload(
  input: DemoEnquiryInput,
  idempotencyKey?: string
) {
  const contactIsEmail = z.email().safeParse(input.contact).success;
  const externalId = createHash("sha256")
    .update(
      idempotencyKey
        ? `submission:${idempotencyKey}`
        : `payload:${JSON.stringify([
            input.name,
            input.contact,
            input.businessName,
            input.businessType,
            input.locations,
          ])}`
    )
    .digest("hex");

  return {
    externalId,
    name: input.name,
    phone: contactIsEmail ? "" : input.contact,
    email: contactIsEmail ? input.contact : "",
    notes: [
      `Business name: ${input.businessName}`,
      `Business type: ${input.businessType}`,
      `Locations: ${input.locations}`,
    ].join("\n"),
  };
}

export async function queueAndSyncCrmLead(
  input: DemoEnquiryInput,
  idempotencyKey?: string
): Promise<void> {
  const lead = createCrmLeadPayload(input, idempotencyKey);
  await enqueueCrmLead(lead, Date.now());
  await processCrmLead(lead.externalId);
}

export async function retryCrmLeadOutbox(limit = 10) {
  const dueEntries = await listDueCrmLeadOutboxEntries(Date.now(), limit);
  const counts = { synced: 0, duplicate: 0, failed: 0, skipped: 0 };

  for (const entry of dueEntries) {
    const outcome = await processCrmLead(entry.externalId);
    counts[outcome]++;
  }

  return counts;
}

async function processCrmLead(
  externalId: string
): Promise<"synced" | "duplicate" | "failed" | "skipped"> {
  const now = Date.now();
  const claimed = await claimCrmLeadOutboxEntry(
    externalId,
    now,
    now + CLAIM_LEASE_MS
  );
  if (!claimed) return "skipped";

  const entry = await getCrmLeadOutboxEntry(externalId);
  if (!entry) return "skipped";

  const apiBaseUrl = process.env.CRM_API_BASE_URL?.trim().replace(/\/+$/, "");
  const apiKey = process.env.CRM_API_KEY;
  let responseStatus: number | null = null;
  let retryAfter: string | null = null;

  try {
    if (!apiBaseUrl || !apiKey) {
      throw new Error("CRM_API_NOT_CONFIGURED");
    }

    const apiUrl = new URL(`${apiBaseUrl}/public/v1/leads`);
    if (
      apiUrl.protocol !== "https:" &&
      apiUrl.hostname !== "localhost" &&
      apiUrl.hostname !== "127.0.0.1"
    ) {
      throw new Error("CRM_API_URL_MUST_USE_HTTPS");
    }

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": apiKey,
      },
      body: JSON.stringify({
        name: entry.name,
        phone: entry.phone,
        email: entry.email,
        external_id: entry.externalId,
      }),
      redirect: "error",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    responseStatus = response.status;
    retryAfter = response.headers.get("Retry-After");

    if (response.status === 200 || response.status === 201) {
      await markCrmLeadOutboxSynced(
        externalId,
        await readCrmLeadId(response)
      );
      return "synced";
    }

    if (response.status === 409) {
      await markCrmLeadOutboxDuplicate(externalId);
      console.warn("[crm-leads] CRM reported a duplicate lead", {
        externalId,
        status: response.status,
      });
      return "duplicate";
    }

    const reason = getHttpFailureReason(response.status);
    const nextAttemptAt =
      Date.now() +
      getRetryDelayMs(entry.attempts, response.status, retryAfter);
    await markCrmLeadOutboxFailed(externalId, reason, nextAttemptAt);
    console.error("[crm-leads] CRM request failed; retry scheduled", {
      externalId,
      status: response.status,
      reason,
      nextAttemptAt,
    });
    return "failed";
  } catch (error) {
    const reason =
      error instanceof Error && error.message === "CRM_API_NOT_CONFIGURED"
        ? "CRM API configuration is missing"
        : error instanceof Error &&
            error.message === "CRM_API_URL_MUST_USE_HTTPS"
          ? "CRM API URL must use HTTPS"
          : responseStatus === null
            ? "CRM network request failed"
            : getHttpFailureReason(responseStatus);
    const nextAttemptAt =
      Date.now() + getRetryDelayMs(entry.attempts, responseStatus, retryAfter);
    await markCrmLeadOutboxFailed(externalId, reason, nextAttemptAt);
    console.error("[crm-leads] CRM request failed; retry scheduled", {
      externalId,
      status: responseStatus,
      reason,
      nextAttemptAt,
    });
    return "failed";
  }
}

function getHttpFailureReason(status: number): string {
  if (status === 401) return "CRM rejected the API key (HTTP 401)";
  if (status === 400 || status === 422) {
    return `CRM rejected the lead payload (HTTP ${status})`;
  }
  if (status === 429) return "CRM rate limit exceeded (HTTP 429)";
  return `CRM request failed (HTTP ${status})`;
}

function getRetryDelayMs(
  attempts: number,
  status: number | null,
  retryAfter: string | null
): number {
  if (status === 429) {
    const retryAfterMs = parseRetryAfter(retryAfter);
    if (retryAfterMs !== null) {
      return Math.min(Math.max(retryAfterMs, 1_000), MAX_RETRY_DELAY_MS);
    }
    return 5 * 60 * 1_000;
  }

  return Math.min(
    60 * 1_000 * 2 ** Math.min(Math.max(attempts - 1, 0), 10),
    MAX_RETRY_DELAY_MS
  );
}

function parseRetryAfter(value: string | null): number | null {
  if (!value) return null;
  const seconds = Number(value);
  if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1_000;

  const retryAt = Date.parse(value);
  return Number.isNaN(retryAt) ? null : retryAt - Date.now();
}

async function readCrmLeadId(response: Response): Promise<string | null> {
  try {
    const body: unknown = await response.json();
    if (!body || typeof body !== "object") return null;
    const record = body as Record<string, unknown>;
    const lead = record.lead;
    const leadRecord =
      lead && typeof lead === "object"
        ? (lead as Record<string, unknown>)
        : undefined;
    const id =
      record.id ??
      record.lead_id ??
      record.leadId ??
      leadRecord?.id ??
      leadRecord?.lead_id;
    return typeof id === "string" || typeof id === "number"
      ? String(id)
      : null;
  } catch {
    return null;
  }
}
