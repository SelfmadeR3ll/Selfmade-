"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { companyDetailsSchema, type FormState, fieldErrors, formObject, joinSchema } from "@/lib/auth/schemas";

export async function createCompany(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = companyDetailsSchema.safeParse(formObject(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  const { companyName, industry, fullName, phone } = parsed.data;

  const supabase = await createClient();
  const { error } = await supabase.rpc("create_company", {
    company_name: companyName,
    industry,
    full_name: fullName,
    phone: phone ?? null,
  });
  if (error) return { error: error.message };
  redirect("/today");
}

export async function acceptInvite(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = joinSchema.safeParse(formObject(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  const { inviteCode, fullName, phone } = parsed.data;

  const supabase = await createClient();
  const { error } = await supabase.rpc("accept_invite", {
    invite_code: inviteCode,
    full_name: fullName,
    phone: phone ?? null,
  });
  if (error) return { error: error.message };
  redirect("/today");
}
