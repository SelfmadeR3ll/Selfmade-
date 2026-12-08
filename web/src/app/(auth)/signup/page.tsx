import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = { title: "Create your company" };

export default function SignupPage() {
  return (
    <Card>
      <h1 className="text-2xl font-bold">Create your company</h1>
      <p className="mb-6 mt-1 text-sm text-muted">You&apos;ll be the owner. You can invite managers and drivers next.</p>
      <SignupForm />
      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand-700 hover:underline">Log in</Link>
      </p>
    </Card>
  );
}
