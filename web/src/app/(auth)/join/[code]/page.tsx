import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getMember } from "@/lib/auth/member";
import { Alert, ButtonLink, Card } from "@/components/ui";
import { JoinForm } from "./join-form";
import { AcceptInviteForm } from "@/app/onboarding/onboarding-forms";

// Shows signed-in, per-company data: always rendered fresh for each request.
export const instant = false;

export const metadata: Metadata = { title: "Join your team" };

const roleLabel = { employee: "a team member", manager: "a manager" } as const;

export default async function JoinPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const supabase = await createClient();
  const { data } = await supabase.rpc("invite_preview", { invite_code: code });
  const invite = Array.isArray(data) ? data[0] : undefined;

  if (!invite) {
    return (
      <Card className="text-center">
        <h1 className="text-xl font-bold">This invite link doesn&apos;t work</h1>
        <p className="mt-2 text-muted">It may have expired or already been used. Ask your manager to send a new one.</p>
      </Card>
    );
  }

  const member = await getMember();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const role = invite.role as keyof typeof roleLabel;

  return (
    <Card>
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">You&apos;re invited</p>
      <h1 className="mt-1 text-2xl font-bold">Join {invite.company_name}</h1>
      <p className="mb-6 mt-1 text-muted">as {roleLabel[role] ?? "a team member"} on RouteReady.</p>

      {member ? (
        <div className="flex flex-col gap-4">
          <Alert tone="info">You&apos;re already part of {member.company.name}. Log out to join with a different account.</Alert>
          <ButtonLink href="/today">Go to my dashboard</ButtonLink>
        </div>
      ) : user ? (
        <AcceptInviteForm inviteCode={code} defaultName={invite.full_name ?? ""} />
      ) : (
        <>
          <JoinForm inviteCode={code} defaultName={invite.full_name ?? ""} />
          <p className="mt-6 text-center text-sm text-muted">
            Already have a RouteReady login?{" "}
            <Link href={`/login?next=/join/${code}`} className="font-semibold text-brand-700 hover:underline">Log in to accept</Link>
          </p>
        </>
      )}
    </Card>
  );
}
