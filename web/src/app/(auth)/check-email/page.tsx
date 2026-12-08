import type { Metadata } from "next";
import { MailCheck } from "lucide-react";
import { Card } from "@/components/ui";

export const metadata: Metadata = { title: "Check your email" };

export default function CheckEmailPage() {
  return (
    <Card className="text-center">
      <MailCheck className="mx-auto mb-3 size-10 text-brand-600" strokeWidth={1.5} aria-hidden />
      <h1 className="text-2xl font-bold">Check your email</h1>
      <p className="mt-2 text-muted">
        We sent you a link to confirm your email. Tap it and you&apos;ll come right back here to finish setting up.
      </p>
      <p className="mt-4 text-sm text-muted">Can&apos;t find it? Check spam or promotions.</p>
    </Card>
  );
}
