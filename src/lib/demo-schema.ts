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
  email: z
    .string()
    .trim()
    .max(254, "Email must be 254 characters or fewer.")
    .email("Please enter a valid email address.")
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number must be 40 characters or fewer."),
  businessName: z
    .string()
    .trim()
    .min(2, "Please enter your business name.")
    .max(120, "Business name must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .max(2000, "Message must be 2000 characters or fewer."),
  businessType: z.enum(businessTypes, {
    error: "Please select a business type.",
  }),
  locations: z.enum(locationCounts, {
    error: "Please select the number of locations.",
  }),
  websiteHoneypot: z.string().max(0).optional(),
}).superRefine((data, context) => {
  if (!data.email && !data.phone.trim()) {
    context.addIssue({
      code: "custom",
      path: ["email"],
      message: "Please enter an email address or phone number.",
    });
  }
});

export type DemoEnquiryInput = z.infer<typeof demoEnquirySchema>;
