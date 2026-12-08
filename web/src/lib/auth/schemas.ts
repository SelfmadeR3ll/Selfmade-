import { z } from "zod";

export const INDUSTRIES = [
  "Delivery",
  "Landscaping",
  "Pest Control",
  "Cleaning",
  "Pool Service",
  "HVAC / Plumbing",
  "Other",
] as const;

const name = z.string().trim().min(1, "Enter a name").max(100, "Keep it under 100 characters");
const phone = z
  .string()
  .trim()
  .max(30)
  .regex(/^[0-9+()\-.\s]*$/, "Use only numbers and + ( ) - .")
  .optional()
  .transform((v) => (v ? v : undefined));
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email"));
const password = z.string().min(8, "Use at least 8 characters").max(72);

export const loginSchema = z.object({ email, password: z.string().min(1, "Enter your password") });

export const companyDetailsSchema = z.object({
  companyName: z.string().trim().min(2, "Enter your business name").max(100),
  industry: z.enum(INDUSTRIES, { error: "Pick an industry" }),
  fullName: name,
  phone,
});

export const signupSchema = companyDetailsSchema.extend({ email, password });

export const joinSchema = z.object({
  inviteCode: z.string().trim().regex(/^[a-z0-9-]{6,64}$/, "Invalid invite link"),
  fullName: name,
  phone,
});

export const joinSignupSchema = joinSchema.extend({ email, password });

export const inviteSchema = z.object({
  fullName: name,
  role: z.enum(["employee", "manager"]),
});

export type FormState = { error?: string; fieldErrors?: Record<string, string>; ok?: string } | undefined;

/** Turns a zod error into one message per field, ready to show under each input. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}

/** Reads a FormData into a plain object of strings (files and repeated keys are ignored). */
export function formObject(form: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string") out[k] = v;
  return out;
}

/** Only allow redirects to our own pages (prevents ?next=https://evil.com). */
export function safeNext(next: string | null | undefined, fallback = "/today"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
