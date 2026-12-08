import { CalendarDays, Clock, LineChart, MapPinned, MessageSquare, Route, ShieldAlert, Sparkles } from "lucide-react";
import { ButtonLink, Logo } from "@/components/ui";

const features = [
  { icon: Sparkles, title: "AI builds your routes", text: "Paste or upload the day's stops. RouteReady splits them across whoever is working and puts every route in the best order." },
  { icon: CalendarDays, title: "Schedule & days off", text: "Weekly shifts, time-off requests, and a clear view of who's working today before you plan a single route." },
  { icon: MapPinned, title: "Live map & SOS", text: "See every driver on the clock in real time. One tap sends an SOS with their exact location to the team." },
  { icon: Route, title: "Driver app", text: "Next stop, navigation in Google Maps or Apple Maps, call the customer, and mark it delivered with a photo." },
  { icon: Clock, title: "Clock in & out", text: "Accurate timesheets with breaks and an edit history, ready to export for payroll." },
  { icon: MessageSquare, title: "Team chat", text: "Company, route and direct chats, plus automatic alerts when something needs attention." },
  { icon: LineChart, title: "Owner dashboard", text: "Income, expenses, profit and deliveries by day, week, two weeks or month. Only owners and managers see it." },
  { icon: ShieldAlert, title: "Your data stays yours", text: "Every company is sealed off from every other company at the database level." },
];

export default function Home() {
  return (
    <div className="bg-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Logo />
        <nav className="flex items-center gap-2">
          <ButtonLink href="/login" variant="ghost">Log in</ButtonLink>
          <ButtonLink href="/signup">Start free trial</ButtonLink>
        </nav>
      </header>

      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-700">For delivery, landscaping, pest control &amp; field crews</p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Plan tomorrow&apos;s routes in two minutes, not two hours.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
            RouteReady builds your routes with AI, runs your schedule, tracks every delivery and clock-in, and shows you
            exactly how the business is doing.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/signup" className="px-6 text-base">Start your free trial</ButtonLink>
            <ButtonLink href="/login" variant="secondary" className="px-6 text-base">I already have an account</ButtonLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-2xl font-bold">Everything your crew needs, in one app</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-card border border-line p-5">
              <Icon className="mb-3 size-6 text-brand-600" strokeWidth={1.75} aria-hidden />
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-900">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-14 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-white">Set up your company in under 5 minutes</h2>
          <p className="text-brand-100">Create your account, invite your team, and build your first routes today.</p>
          <ButtonLink href="/signup" variant="secondary" className="px-6">Get started</ButtonLink>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted sm:px-6">© RouteReady</footer>
    </div>
  );
}
