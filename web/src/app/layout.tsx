import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "RouteReady: routes, crews and deliveries in one place", template: "%s · RouteReady" },
  description:
    "RouteReady builds your daily routes with AI, schedules your team, tracks deliveries and clock-ins, and shows owners the numbers that matter.",
};

export const viewport: Viewport = { themeColor: "#14532d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
