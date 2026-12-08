import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui";
import { LoginForm } from "./login-form";

// Reads the URL and login state: rendered fresh for each request.
export const instant = false;

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return (
    <Card>
      <h1 className="text-2xl font-bold">Welcome back</h1>
      <p className="mb-6 mt-1 text-sm text-muted">Log in to your company&apos;s RouteReady.</p>
      {error && <p className="mb-4 text-sm text-danger">That link didn&apos;t work or has expired. Please log in.</p>}
      <LoginForm next={next} />
      <p className="mt-6 text-center text-sm text-muted">
        New business?{" "}
        <Link href="/signup" className="font-semibold text-brand-700 hover:underline">Create an account</Link>
        <br />
        Employee? Use the invite link your manager sent you.
      </p>
    </Card>
  );
}
