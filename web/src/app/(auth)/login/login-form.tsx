"use client";

import { useActionState } from "react";
import { login } from "../actions";
import { Alert, Field } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";

export function LoginForm({ next }: { next?: string }) {
  const [state, action] = useActionState(login, undefined);
  const fe = state?.fieldErrors ?? {};
  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      {state?.error && <Alert>{state.error}</Alert>}
      <input type="hidden" name="next" value={next ?? ""} />
      <Field label="Email" name="email" type="email" autoComplete="email" required error={fe.email} />
      <Field label="Password" name="password" type="password" autoComplete="current-password" required error={fe.password} />
      <SubmitButton pendingText="Logging in…">Log in</SubmitButton>
    </form>
  );
}
