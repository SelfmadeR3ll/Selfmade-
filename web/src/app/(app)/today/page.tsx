import type { Metadata } from "next";
import { CheckCircle2, Circle } from "lucide-react";
import { requireMember, isManager } from "@/lib/auth/member";
import { createClient } from "@/lib/supabase/server";
import { ButtonLink, Card } from "@/components/ui";

// Shows signed-in, per-company data: always rendered fresh for each request.
export const instant = false;

export const metadata: Metadata = { title: "Today" };

export default async function TodayPage() {
  const member = await requireMember();
  const supabase = await createClient();
  const { count: teamCount } = await supabase.from("profiles").select("id", { count: "exact", head: true }).eq("active", true);

  const firstName = member.fullName.split(" ")[0];
  const today = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: member.company.timezone }).format(new Date());

  const steps = [
    { done: true, title: "Create your company", text: "Done. Welcome aboard." },
    { done: (teamCount ?? 0) > 1, title: "Invite your team", text: "Send invite links to your managers and drivers.", href: "/team", cta: "Invite people" },
    { done: false, title: "Set your home base & hours", text: "Coming next: where routes start and when the day begins." },
    { done: false, title: "Build your first routes", text: "Coming soon: paste your stops and let AI plan the day." },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-sm text-muted">{today}</p>
        <h1 className="text-2xl font-bold">Good to see you, {firstName}</h1>
      </div>

      {isManager(member) ? (
        <Card>
          <h2 className="text-lg font-semibold">Get {member.company.name} ready</h2>
          <p className="mt-1 text-sm text-muted">A few steps and your crew is ready to roll.</p>
          <ol className="mt-5 flex flex-col divide-y divide-line">
            {steps.map((s) => (
              <li key={s.title} className="flex items-start gap-3 py-3">
                {s.done ? (
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-600" aria-label="Done" />
                ) : (
                  <Circle className="mt-0.5 size-5 shrink-0 text-gray-300" aria-label="Not done" />
                )}
                <div className="flex-1">
                  <p className={s.done ? "font-medium text-muted line-through" : "font-medium"}>{s.title}</p>
                  <p className="text-sm text-muted">{s.text}</p>
                </div>
                {!s.done && s.href && (
                  <ButtonLink href={s.href} variant="secondary" className="shrink-0">{s.cta}</ButtonLink>
                )}
              </li>
            ))}
          </ol>
        </Card>
      ) : (
        <Card>
          <h2 className="text-lg font-semibold">You&apos;re all set</h2>
          <p className="mt-1 text-muted">
            When your manager publishes today&apos;s route, it will show up here with your stops in order.
          </p>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-muted">Team members</p>
          <p className="mt-1 text-3xl font-bold tabular-nums">{teamCount ?? 0}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Stops today</p>
          <p className="mt-1 text-3xl font-bold tabular-nums">0</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Clocked in</p>
          <p className="mt-1 text-3xl font-bold tabular-nums">0</p>
        </Card>
      </div>
    </div>
  );
}
