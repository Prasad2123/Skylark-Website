import { z } from "zod";

/**
 * Strips HTML/script tags and collapses excess whitespace to prevent XSS/injection.
 */
export function sanitizeText(value: string): string {
  return value
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<[^>]*>?/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

const sanitizedString = (minLen: number, maxLen: number, label: string) =>
  z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(minLen, `${label} must be at least ${minLen} characters.`)
        .max(maxLen, `${label} must be under ${maxLen} characters.`)
    );

export const indianMobileSchema = z
  .string()
  .transform((v) => v.replace(/\D/g, ""))
  .pipe(
    z
      .string()
      .regex(
        /^[6-9]\d{9}$/,
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
      )
  );

export const optionalEmailSchema = z
  .string()
  .transform((v) => sanitizeText(v).toLowerCase())
  .pipe(
    z.union([
      z.literal(""),
      z
        .string()
        .max(120, "Email address is too long.")
        .email("Enter a valid email address."),
    ])
  )
  .optional()
  .default("");

export const requiredEmailSchema = z
  .string()
  .transform((v) => sanitizeText(v).toLowerCase())
  .pipe(
    z
      .string()
      .min(5, "Email address is required.")
      .max(120, "Email address is too long.")
      .email("Enter a valid email address.")
  );

export const syllabusLeadSchema = z.object({
  fullName: sanitizedString(2, 80, "Full name"),
  mobile: indianMobileSchema,
  email: optionalEmailSchema,
  courseSlug: sanitizedString(2, 80, "Course"),
  website_url: z.string().max(200).optional().default(""),
});

export type SyllabusLeadInput = z.input<typeof syllabusLeadSchema>;

export const enquirySchema = z.object({
  formType: z.enum(["registration", "quick-enquiry", "alumni-connect"]),
  fullName: sanitizedString(2, 80, "Full name"),
  mobile: indianMobileSchema,
  email: optionalEmailSchema,
  course: sanitizedString(2, 100, "Course"),
  batchTiming: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(100))
    .optional()
    .default(""),
  message: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(500, "Message must be under 500 characters."))
    .optional()
    .default(""),
  website_url: z.string().max(200).optional().default(""),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
