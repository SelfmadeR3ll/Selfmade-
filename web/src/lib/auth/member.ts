import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Role = "owner" | "manager" | "employee";

export type Member = {
  userId: string;
  email: string;
  fullName: string;
  phone: string | null;
  role: Role;
  company: { id: string; name: string; industry: string; timezone: string };
};

/** The signed-in user's profile and company, or null. Cached per request. */
export const getMember = cache(async (): Promise<Member | null> => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("full_name, phone, role, active, companies (id, name, industry, timezone)")
    .eq("id", user.id)
    .maybeSingle();
  if (!data || !data.active || !data.companies) return null;

  const company = Array.isArray(data.companies) ? data.companies[0] : data.companies;
  return {
    userId: user.id,
    email: user.email ?? "",
    fullName: data.full_name,
    phone: data.phone,
    role: data.role as Role,
    company,
  };
});

/** Use at the top of every app page: sends visitors to log in, and new users to finish setup. */
export async function requireMember(): Promise<Member> {
  const member = await getMember();
  if (member) return member;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  redirect(user ? "/onboarding" : "/login");
}

export const isManager = (m: Member) => m.role === "owner" || m.role === "manager";

/** For manager-only pages and actions. The database enforces the same rule. */
export async function requireManager(): Promise<Member> {
  const member = await requireMember();
  if (!isManager(member)) redirect("/today");
  return member;
}
