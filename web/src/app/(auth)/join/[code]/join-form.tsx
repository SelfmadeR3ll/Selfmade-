"use client";

import { useActionState } from "react";
import { joinSignup } from "../../actions";
import { Alert, Field } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";

export function JoinForm({ inviteCode, defaultName }: { inviteCode: string; defaultName: string }) {
  const [state, action] = useActionState(joinSignup, undefined);
  const fe = state?.fieldErrors ?? {};
  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      {state?.error && <Alert>{state.error}</Alert>}
      {fe.inviteCode && <Alert>{fe.inviteCode}</Alert>}
      <input type="hidden" name="inviteCode" value={inviteCode} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" name="fullName" defaultValue={defaultName} autoComplete="name" required error={fe.fullName} />
        <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" error={fe.phone} />
      </div>
      <Field label="Email" name="email" type="email" autoComplete="email" required error={fe.email} />
      <Field label="Create a password" name="password" type="password" autoComplete="new-password" required hint="At least 8 characters" error={fe.password} />
      <SubmitButton pendingText="Joining…">Join the team</SubmitButton>
    </form>
  );
}
