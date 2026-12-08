import type { Metadata } from "next";
import { Users } from "lucide-react";
import { requireMember, isManager } from "@/lib/auth/member";
import { createClient } from "@/lib/supabase/server";
import { env } from "@/lib/env";
import { Badge, Button, Card } from "@/components/ui";
import { CopyLink, InviteForm } from "./invite-form";
import { cancelInvite, setActive } from "./actions";

// Shows signed-in, per-company data: always rendered fresh for each request.
export const instant = false;

export const metadata: Metadata = { title: "Team" };

const roleBadge = {
  owner: <Badge tone="green">Owner</Badge>,
  manager: <Badge tone="blue">Manager</Badge>,
  employee: <Badge>Team member</Badge>,
} as const;

export default async function TeamPage() {
  const member = await requireMember();
  const manager = isManager(member);
  const supabase = await createClient();

  const [{ data: people, error }, { data: invites }] = await Promise.all([
    supabase.from("profiles").select("id, full_name, phone, role, active").order("active", { ascending: false }).order("full_name"),
    manager
      ? supabase.from("invites").select("id, code, full_name, role, expires_at").is("used_at", null).gt("expires_at", new Date().toISOString()).order("created_at", { ascending: false })
      : Promise.resolve({ data: [] as { id: string; code: string; full_name: string | null; role: string; expires_at: string }[] }),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Team</h1>
        <p className="text-sm text-muted">Everyone at {member.company.name} who uses RouteReady.</p>
      </div>

      {manager && (
        <Card>
          <h2 className="text-lg font-semibold">Invite someone</h2>
          <p className="mb-4 mt-1 text-sm text-muted">Create a link and text it to them. Links work once and expire after 14 days.</p>
          <InviteForm canInviteManagers={member.role === "owner"} />
          {invites && invites.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-muted">Waiting to join</h3>
              <ul className="mt-2 divide-y divide-line">
                {invites.map((inv) => (
                  <li key={inv.id} className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center">
                    <div className="flex-1">
                      <p className="font-medium">{inv.full_name ?? "Unnamed invite"}</p>
                      <p className="text-xs text-muted">
                        {inv.role === "manager" ? "Manager" : "Team member"} · expires{" "}
                        {new Date(inv.expires_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <CopyLink url={`${env.siteUrl}/join/${inv.code}`} />
                      <form action={cancelInvite}>
                        <input type="hidden" name="id" value={inv.id} />
                        <Button variant="ghost" type="submit">Cancel</Button>
                      </form>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      )}

      <Card className="p-0 sm:p-0">
        {error ? (
          <p className="p-6 text-danger">Couldn&apos;t load your team. Refresh the page to try again.</p>
        ) : !people || people.length <= 1 ? (
          <div className="flex flex-col items-center p-10 text-center">
            <Users className="mb-3 size-10 text-gray-300" strokeWidth={1.5} aria-hidden />
            <p className="font-semibold">It&apos;s just you so far</p>
            <p className="mt-1 max-w-sm text-sm text-muted">Invite your drivers and managers above. They&apos;ll show up here once they join.</p>
          </div>
        ) : null}
        {people && people.length > 0 && (
          <ul className="divide-y divide-line">
            {people.map((p) => (
              <li key={p.id} className={`flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:px-6 ${p.active ? "" : "opacity-60"}`}>
                <div className="flex flex-1 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-900" aria-hidden>
                    {p.full_name.split(" ").map((w: string) => w[0]).slice(0, 2).join("").toUpperCase()}
                  </span>
                  <div>
                    <p className="font-medium">
                      {p.full_name} {p.id === member.userId && <span className="text-sm text-muted">(you)</span>}
                    </p>
                    <p className="text-sm text-muted">{p.phone ?? "No phone"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pl-13 sm:pl-0">
                  {roleBadge[p.role as keyof typeof roleBadge]}
                  {!p.active && <Badge tone="amber">Deactivated</Badge>}
                  {manager && p.id !== member.userId && p.role !== "owner" && (member.role === "owner" || p.role === "employee") && (
                    <form action={setActive}>
                      <input type="hidden" name="id" value={p.id} />
                      <input type="hidden" name="active" value={String(!p.active)} />
                      <Button variant={p.active ? "danger" : "secondary"} type="submit">{p.active ? "Deactivate" : "Reactivate"}</Button>
                    </form>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
