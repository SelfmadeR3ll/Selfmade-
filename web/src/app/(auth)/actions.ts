"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { env } from "@/lib/env";
import {
  type FormState,
  fieldErrors,
  formObject,
  joinSignupSchema,
  loginSchema,
  safeNext,
  signupSchema,
} from "@/lib/auth/schemas";

function friendly(message: string): string {
  if (/invalid login credentials/i.test(message)) return "That email and password don't match.";
  if (/already registered|already been registered/i.test(message)) return "That email already has an account. Log in instead.";
  if (/email not confirmed/i.test(message)) return "Please confirm your email first. Check your inbox for the link.";
  if (/rate limit/i.test(message)) return "Too many tries. Please wait a minute and try again.";
  return message;
}

export async function login(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse(formObject(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: friendly(error.message) };
  redirect(safeNext(String(form.get("next") ?? "")));
}

/** Owner sign-up: creates the login, then the company (right away, or after the email link is clicked). */
export async function signup(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = signupSchema.safeParse(formObject(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  const { email, password, companyName, industry, fullName, phone } = parsed.data;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${env.siteUrl}/auth/callback?next=/onboarding`,
      // Saved on the account so setup can finish after the email confirmation link.
      data: { full_name: fullName, phone, company_name: companyName, industry },
    },
  });
  if (error) return { error: friendly(error.message) };

  if (!data.session) redirect("/check-email");

  const { error: rpcError } = await supabase.rpc("create_company", {
    company_name: companyName,
    industry,
    full_name: fullName,
    phone: phone ?? null,
  });
  if (rpcError) return { error: friendly(rpcError.message) };
  redirect("/today");
}

/** Employee sign-up from an invite link. */
export async function joinSignup(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = joinSignupSchema.safeParse(formObject(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  const { email, password, inviteCode, fullName, phone } = parsed.data;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${env.siteUrl}/auth/callback?next=/onboarding`,
      data: { full_name: fullName, phone, invite_code: inviteCode },
    },
  });
  if (error) return { error: friendly(error.message) };
  if (!data.session) redirect("/check-email");

  const { error: rpcError } = await supabase.rpc("accept_invite", {
    invite_code: inviteCode,
    full_name: fullName,
    phone: phone ?? null,
  });
  if (rpcError) return { error: friendly(rpcError.message) };
  redirect("/today");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
