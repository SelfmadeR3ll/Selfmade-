"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Clock, Home, LineChart, MapPinned, MessageSquare, Route, Users } from "lucide-react";
import { cx } from "@/components/ui";

type Item = { href: string; label: string; icon: typeof Home; managerOnly?: boolean; soon?: boolean };

const ITEMS: Item[] = [
  { href: "/today", label: "Today", icon: Home },
  { href: "/routes", label: "Routes", icon: Route, soon: true },
  { href: "/map", label: "Live map", icon: MapPinned, soon: true },
  { href: "/schedule", label: "Schedule", icon: CalendarDays, soon: true },
  { href: "/team", label: "Team", icon: Users },
  { href: "/timesheets", label: "Timesheets", icon: Clock, soon: true },
  { href: "/chat", label: "Chat", icon: MessageSquare, soon: true },
  { href: "/dashboard", label: "Dashboard", icon: LineChart, managerOnly: true, soon: true },
];

export function SideNav({ manager }: { manager: boolean }) {
  const path = usePathname();
  return (
    <nav className="flex flex-col gap-0.5" aria-label="Main">
      {ITEMS.filter((i) => manager || !i.managerOnly).map(({ href, label, icon: Icon, soon }) => {
        const active = path === href || path.startsWith(href + "/");
        if (soon)
          return (
            <span key={href} className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm text-brand-100/50" title="Coming soon">
              <Icon className="size-5" strokeWidth={1.75} aria-hidden />
              {label}
              <span className="ml-auto rounded bg-white/10 px-1.5 text-[10px] font-semibold uppercase">Soon</span>
            </span>
          );
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cx(
              "flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium",
              active ? "bg-white/15 text-white" : "text-brand-100 hover:bg-white/10 hover:text-white",
            )}
          >
            <Icon className="size-5" strokeWidth={1.75} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Phone navigation: the most-used screens as a bottom tab bar, within thumb reach. */
export function BottomNav() {
  const path = usePathname();
  const tabs = ITEMS.filter((i) => !i.soon);
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = path === href || path.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cx("flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium", active ? "text-brand-700" : "text-muted")}
          >
            <Icon className="size-6" strokeWidth={1.75} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
