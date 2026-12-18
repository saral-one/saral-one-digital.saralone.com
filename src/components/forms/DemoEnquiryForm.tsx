"use client";

import { useRef, useState } from "react";
import { CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import {
  businessTypes,
  locationCounts,
  demoEnquirySchema,
} from "@/lib/demo-schema";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
  }
}

type FieldErrors = Partial<
  Record<"name" | "contact" | "businessName" | "businessType" | "locations", string>
>;

function trackLeadConversion() {
  const event = [
    "event",
    "conversion",
    { send_to: "AW-18474451825/cyuHCKXw88wdEPGGp-lE" },
  ];

  if (typeof window.gtag === "function") {
    window.gtag(...event);
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
}

export function DemoEnquiryForm() {
  const submissionIdRef = useRef<string | null>(null);
  const submissionInProgressRef = useRef(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState<string>("");
  const [locations, setLocations] = useState<string>("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [integrationPending, setIntegrationPending] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInProgressRef.current) return;
    setFieldErrors({});
    setFormError(null);
    setIntegrationPending(false);
    setSuccessMessage(null);

    const parsed = demoEnquirySchema.safeParse({
      name,
      contact,
      businessName,
      businessType,
      locations,
      websiteHoneypot,
    });

    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        name: flattened.name?.[0],
        contact: flattened.contact?.[0],
        businessName: flattened.businessName?.[0],
        businessType: flattened.businessType?.[0],
        locations: flattened.locations?.[0],
      });
      return;
    }

    submissionInProgressRef.current = true;
    const submissionId = submissionIdRef.current ?? crypto.randomUUID();
    submissionIdRef.current = submissionId;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": submissionId,
        },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        integrationPending?: boolean;
        fieldErrors?: Record<string, string[]>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors({
            name: payload.fieldErrors.name?.[0],
            contact: payload.fieldErrors.contact?.[0],
            businessName: payload.fieldErrors.businessName?.[0],
            businessType: payload.fieldErrors.businessType?.[0],
            locations: payload.fieldErrors.locations?.[0],
          });
        }
        setIntegrationPending(Boolean(payload.integrationPending));
        setFormError(
          payload.error ||
            "We could not submit your trial request right now. Please try again."
          );
        return;
      }

      trackLeadConversion();
      setSuccessMessage(
        payload.message ||
          "Thank you. Your Saral Digital trial request has been submitted."
      );
      setName("");
      setContact("");
      setBusinessName("");
      setBusinessType("");
      setLocations("");
      submissionIdRef.current = null;
    } catch {
      setFormError(
        "Network error while submitting your request. Please check your connection or use Saral One's contact page."
      );
    } finally {
      submissionInProgressRef.current = false;
      setIsSubmitting(false);
    }
  }

  if (successMessage) {
    return (
      <div
        role="status"
        className="rounded-[20px] border border-emerald-200 bg-emerald-50 p-6 text-emerald-950"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-heading text-base font-bold">Trial Request Confirmed</h2>
            <p className="mt-1 text-sm text-emerald-900">{successMessage}</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSuccessMessage(null)}
              className="mt-4"
            >
              Submit another enquiry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-[20px] border border-[#E8ECF3] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:p-8"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-honeypot">Leave this field empty</label>
        <input
          id="website-honeypot"
          name="websiteHoneypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="demo-name"
          className="block text-sm font-semibold text-[#111827]"
        >
          Your Name <span className="text-red-600">*</span>
        </label>
        <input
          id="demo-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Aarav Sharma"
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? "demo-name-error" : undefined}
          className="mt-1.5 block w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#7D8796] focus:border-[#0A1F4D] focus:outline-none"
        />
        {fieldErrors.name && (
          <p id="demo-name-error" className="mt-1.5 text-xs font-medium text-red-600">
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="demo-contact"
          className="block text-sm font-semibold text-[#111827]"
        >
          Phone Number or Email <span className="text-red-600">*</span>
        </label>
        <input
          id="demo-contact"
          name="contact"
          type="text"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="e.g., name@business.com or +91 98XXXXXXXX"
          aria-invalid={Boolean(fieldErrors.contact)}
          aria-describedby={
            fieldErrors.contact ? "demo-contact-error" : undefined
          }
          className="mt-1.5 block w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#7D8796] focus:border-[#0A1F4D] focus:outline-none"
        />
        {fieldErrors.contact && (
          <p
            id="demo-contact-error"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {fieldErrors.contact}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="demo-business-name"
          className="block text-sm font-semibold text-[#111827]"
        >
          Business Name <span className="text-red-600">*</span>
        </label>
        <input
          id="demo-business-name"
          name="businessName"
          type="text"
          required
          autoComplete="organization"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          placeholder="e.g., Horizon Dental Care"
          aria-invalid={Boolean(fieldErrors.businessName)}
          aria-describedby={
            fieldErrors.businessName ? "demo-business-name-error" : undefined
          }
          className="mt-1.5 block w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#7D8796] focus:border-[#0A1F4D] focus:outline-none"
        />
        {fieldErrors.businessName && (
          <p
            id="demo-business-name-error"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {fieldErrors.businessName}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="demo-business-type"
            className="block text-sm font-semibold text-[#111827]"
          >
            Business Type <span className="text-red-600">*</span>
          </label>
          <select
            id="demo-business-type"
            name="businessType"
            required
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            aria-invalid={Boolean(fieldErrors.businessType)}
            aria-describedby={
              fieldErrors.businessType ? "demo-business-type-error" : undefined
            }
            className="mt-1.5 block w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0A1F4D] focus:outline-none"
          >
            <option value="">Select business type</option>
            {businessTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {fieldErrors.businessType && (
            <p
              id="demo-business-type-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {fieldErrors.businessType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="demo-locations"
            className="block text-sm font-semibold text-[#111827]"
          >
            Number of Locations <span className="text-red-600">*</span>
          </label>
          <select
            id="demo-locations"
            name="locations"
            required
            value={locations}
            onChange={(e) => setLocations(e.target.value)}
            aria-invalid={Boolean(fieldErrors.locations)}
            aria-describedby={
              fieldErrors.locations ? "demo-locations-error" : undefined
            }
            className="mt-1.5 block w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0A1F4D] focus:outline-none"
          >
            <option value="">Select locations</option>
            {locationCounts.map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
          {fieldErrors.locations && (
            <p
              id="demo-locations-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {fieldErrors.locations}
            </p>
          )}
        </div>
      </div>

      {formError && (
        <div
          role="alert"
          className="rounded-[14px] border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium">{formError}</p>
              {integrationPending && (
                <a
                  href={siteConfig.parentContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-semibold text-red-800 underline hover:text-red-950"
                >
                  <span>Open Saral One Contact Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        loading={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? "Submitting Request..." : "Book a Trial"}
      </Button>
    </form>
  );
}
