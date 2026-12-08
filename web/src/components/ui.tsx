import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

const buttonStyles = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 border-brand-600",
  secondary: "bg-white text-ink hover:bg-surface border-line",
  danger: "bg-white text-danger hover:bg-red-50 border-red-200",
  ghost: "bg-transparent text-muted hover:text-ink hover:bg-surface border-transparent",
};
const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

type Variant = keyof typeof buttonStyles;

export function Button({ variant = "primary", className, ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={cx(buttonBase, buttonStyles[variant], className)} {...props} />;
}

export function ButtonLink({ variant = "primary", className, ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={cx(buttonBase, buttonStyles[variant], className)} {...props} />;
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx("rounded-card border border-line bg-white p-4 sm:p-6", className)} {...props} />;
}

export function Field({ label, name, error, hint, className, ...props }: ComponentProps<"input"> & {
  label: string;
  name: string;
  error?: string;
  hint?: string;
}) {
  const id = `f-${name}`;
  return (
    <label htmlFor={id} className={cx("flex flex-col gap-1.5", className)}>
      <span className="text-sm font-medium text-ink">{label}</span>
      <input
        id={id}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cx(
          "min-h-11 rounded-lg border bg-white px-3 text-base text-ink placeholder:text-gray-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100",
          error ? "border-danger" : "border-line",
        )}
        {...props}
      />
      {hint && !error && <span className="text-xs text-muted">{hint}</span>}
      {error && <span id={`${id}-err`} className="text-sm text-danger">{error}</span>}
    </label>
  );
}

export function Select({ label, name, error, children, ...props }: ComponentProps<"select"> & {
  label: string;
  name: string;
  error?: string;
  children: ReactNode;
}) {
  const id = `f-${name}`;
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-ink">{label}</span>
      <select
        id={id}
        name={name}
        className={cx(
          "min-h-11 rounded-lg border bg-white px-3 text-base text-ink focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100",
          error ? "border-danger" : "border-line",
        )}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-sm text-danger">{error}</span>}
    </label>
  );
}

export function Alert({ tone = "error", children }: { tone?: "error" | "success" | "info"; children: ReactNode }) {
  const styles = {
    error: "border-red-200 bg-red-50 text-danger",
    success: "border-brand-100 bg-brand-50 text-brand-900",
    info: "border-blue-200 bg-blue-50 text-info",
  };
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cx("rounded-lg border px-4 py-3 text-sm", styles[tone])}>
      {children}
    </div>
  );
}

export function Badge({ tone = "gray", children }: { tone?: "gray" | "green" | "blue" | "amber"; children: ReactNode }) {
  const styles = {
    gray: "bg-gray-100 text-gray-700",
    green: "bg-brand-100 text-brand-900",
    blue: "bg-blue-100 text-info",
    amber: "bg-amber-100 text-warn",
  };
  return <span className={cx("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", styles[tone])}>{children}</span>;
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={cx("inline-flex items-center gap-2 text-lg font-bold", light ? "text-white" : "text-ink")}>
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#15803d" />
        <path d="M16 6c-4.4 0-8 3.5-8 7.8C8 19.6 16 27 16 27s8-7.4 8-13.2C24 9.5 20.4 6 16 6z" fill="#bbf7d0" />
        <circle cx="16" cy="13.8" r="3" fill="#14532d" />
      </svg>
      RouteReady
    </span>
  );
}

export { cx };
