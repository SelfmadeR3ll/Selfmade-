import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getMember } from "@/lib/auth/member";
import { Card, Logo } from "@/components/ui";
import { AcceptInviteForm, CreateCompanyForm } from "./onboarding-forms";

// Shows signed-in, per-company data: always rendered fresh for each request.
export const instant = false;

export const metadata: Metadata = { title: "Finish setting up" };

const str = (v: unknown) => (typeof v === "string" ? v : undefined);

/** Where new accounts land after confirming their email: create the company, or accept the invite they signed up with. */
export default async function OnboardingPage() {
  if (await getMember()) redirect("/today");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const meta = user.user_metadata ?? {};
  const inviteCode = str(meta.invite_code);

  return (
    <div className="flex min-h-dvh flex-col items-center bg-surface px-4 py-10">
      <div className="mb-8"><Logo /></div>
      <main className="w-full max-w-md">
        <Card>
          {inviteCode ? (
            <>
              <h1 className="text-2xl font-bold">Almost there</h1>
              <p className="mb-6 mt-1 text-sm text-muted">Confirm your details to join your team.</p>
              <AcceptInviteForm inviteCode={inviteCode} defaultName={str(meta.full_name)} defaultPhone={str(meta.phone)} />
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold">Set up your company</h1>
              <p className="mb-6 mt-1 text-sm text-muted">Your email is confirmed. One last step.</p>
              <CreateCompanyForm
                defaults={{
                  companyName: str(meta.company_name),
                  industry: str(meta.industry),
                  fullName: str(meta.full_name),
                  phone: str(meta.phone),
                }}
              />
            </>
          )}
        </Card>
      </main>
    </div>
  );
}
