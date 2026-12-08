"use client";

import { useActionState } from "react";
import { signup } from "../actions";
import { INDUSTRIES } from "@/lib/auth/schemas";
import { Alert, Field, Select } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";

export function SignupForm() {
  const [state, action] = useActionState(signup, undefined);
  const fe = state?.fieldErrors ?? {};
  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      {state?.error && <Alert>{state.error}</Alert>}
      <Field label="Business name" name="companyName" autoComplete="organization" placeholder="QuickDrop Local Delivery" required error={fe.companyName} />
      <Select label="Industry" name="industry" defaultValue="Delivery" error={fe.industry}>
        {INDUSTRIES.map((i) => (
          <option key={i}>{i}</option>
        ))}
      </Select>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" name="fullName" autoComplete="name" required error={fe.fullName} />
        <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" error={fe.phone} />
      </div>
      <Field label="Work email" name="email" type="email" autoComplete="email" required error={fe.email} />
      <Field label="Password" name="password" type="password" autoComplete="new-password" required hint="At least 8 characters" error={fe.password} />
      <SubmitButton pendingText="Creating your company…">Create my company</SubmitButton>
    </form>
  );
}
