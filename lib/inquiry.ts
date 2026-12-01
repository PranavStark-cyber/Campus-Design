import { z } from "zod";

const oneLine = (max: number) => z.string().trim().max(max).refine((v) => !/[\r\n]/.test(v), "Use a single line");

export const inquirySchema = z.object({
  type: z.enum(["enquiry", "application"]),
  name: oneLine(100).refine((v) => v.length >= 2, "Enter your name"),
  email: z.string().trim().max(200).pipe(z.email("Enter an email address such as name@example.com")),
  phone: oneLine(30).refine((v) => v === "" || /^\+?[0-9 ()-]{7,}$/.test(v), "Enter a phone number using digits, or leave this empty"),
  program: z.string().max(100),
  message: z.string().trim().min(10, "Write at least 10 characters").max(3000, "Keep the message under 3000 characters"),
  consent: z.literal("yes", "Tick the box so we may reply to you"),
  website: z.string().max(200).optional(),
});
export type Inquiry = z.infer<typeof inquirySchema>;
export type FieldErrors = Partial<Record<keyof Inquiry, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof Inquiry;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
