import { LogOut } from "lucide-react";
import { requireMember, isManager } from "@/lib/auth/member";
import { logout } from "@/app/(auth)/actions";
import { BottomNav, SideNav } from "@/components/app-nav";
import { Logo } from "@/components/ui";

// Shows signed-in, per-company data: always rendered fresh for each request.
export const instant = false;

const roleName = { owner: "Owner", manager: "Manager", employee: "Team member" } as const;

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const member = await requireMember();
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="hidden flex-col bg-brand-900 px-3 py-5 lg:sticky lg:top-0 lg:flex lg:h-dvh">
        <div className="px-2">
          <Logo light />
          <p className="mt-1 truncate pl-9 text-xs text-brand-100/80">{member.company.name}</p>
        </div>
        <div className="mt-6 flex-1">
          <SideNav manager={isManager(member)} />
        </div>
        <div className="border-t border-white/10 px-2 pt-4">
          <p className="truncate text-sm font-semibold text-white">{member.fullName}</p>
          <p className="text-xs text-brand-100/80">{roleName[member.role]}</p>
          <form action={logout} className="mt-3">
            <button className="flex items-center gap-2 text-sm text-brand-100 hover:text-white">
              <LogOut className="size-4" aria-hidden /> Log out
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-h-dvh flex-col">
        <header className="flex items-center justify-between border-b border-line bg-white px-4 py-3 lg:hidden">
          <div>
            <Logo />
            <p className="pl-9 text-xs text-muted">{member.company.name}</p>
          </div>
          <form action={logout}>
            <button className="flex min-h-11 items-center gap-1.5 px-2 text-sm text-muted" aria-label="Log out">
              <LogOut className="size-5" aria-hidden />
            </button>
          </form>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-6 sm:px-6 lg:pb-10">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}
