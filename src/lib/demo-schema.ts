import { z } from "zod";

export const businessTypes = [
  "Retail & Storefront",
  "Healthcare & Clinic",
  "Hospitality & Food",
  "Professional Services",
  "Home & Local Services",
  "Education & Training",
  "Multi-location Business",
  "Other",
] as const;

export const locationCounts = [
  "1 location",
  "2–5 locations",
  "6–15 locations",
  "16+ locations",
] as const;

export const demoEnquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  contact: z
    .string()
    .trim()
    .min(5, "Please enter a valid phone number or email address.")
    .max(120, "Contact details must be 120 characters or fewer."),
  businessName: z
    .string()
    .trim()
    .min(2, "Please enter your business name.")
    .max(120, "Business name must be 120 characters or fewer."),
  businessType: z.enum(businessTypes, {
    error: "Please select a business type.",
  }),
  locations: z.enum(locationCounts, {
    error: "Please select the number of locations.",
  }),
  websiteHoneypot: z.string().max(0).optional(),
});

export type DemoEnquiryInput = z.infer<typeof demoEnquirySchema>;
