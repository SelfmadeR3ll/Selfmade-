"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { requireManager } from "@/lib/auth/member";
import { type FormState, fieldErrors, formObject, inviteSchema } from "@/lib/auth/schemas";

export async function createInvite(_prev: FormState, form: FormData): Promise<FormState> {
  const member = await requireManager();
  const parsed = inviteSchema.safeParse(formObject(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  if (parsed.data.role === "manager" && member.role !== "owner") return { error: "Only the owner can invite managers." };

  const supabase = await createClient();
  const { error } = await supabase.from("invites").insert({
    company_id: member.company.id,
    role: parsed.data.role,
    full_name: parsed.data.fullName,
    created_by: member.userId,
  });
  if (error) return { error: "Couldn't create the invite. Please try again." };
  revalidatePath("/team");
  return { ok: `Invite created for ${parsed.data.fullName}. Copy the link below and text it to them.` };
}

const idSchema = z.uuid();

export async function cancelInvite(form: FormData) {
  await requireManager();
  const id = idSchema.parse(form.get("id"));
  const supabase = await createClient();
  await supabase.from("invites").delete().eq("id", id);
  revalidatePath("/team");
}

export async function setActive(form: FormData) {
  const member = await requireManager();
  const id = idSchema.parse(form.get("id"));
  const active = form.get("active") === "true";
  if (id === member.userId) return;
  const supabase = await createClient();
  await supabase.from("profiles").update({ active }).eq("id", id);
  revalidatePath("/team");
}
