"use client";

import { useActionState } from "react";
import { acceptInvite, createCompany } from "./actions";
import { INDUSTRIES } from "@/lib/auth/schemas";
import { Alert, Field, Select } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";

type CompanyDefaults = { companyName?: string; industry?: string; fullName?: string; phone?: string };

export function CreateCompanyForm({ defaults }: { defaults: CompanyDefaults }) {
  const [state, action] = useActionState(createCompany, undefined);
  const fe = state?.fieldErrors ?? {};
  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      {state?.error && <Alert>{state.error}</Alert>}
      <Field label="Business name" name="companyName" defaultValue={defaults.companyName} required error={fe.companyName} />
      <Select label="Industry" name="industry" defaultValue={defaults.industry ?? "Delivery"} error={fe.industry}>
        {INDUSTRIES.map((i) => (
          <option key={i}>{i}</option>
        ))}
      </Select>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" name="fullName" defaultValue={defaults.fullName} required error={fe.fullName} />
        <Field label="Phone (optional)" name="phone" type="tel" defaultValue={defaults.phone} error={fe.phone} />
      </div>
      <SubmitButton pendingText="Setting up…">Finish setup</SubmitButton>
    </form>
  );
}

export function AcceptInviteForm({ inviteCode, defaultName, defaultPhone }: { inviteCode: string; defaultName?: string; defaultPhone?: string }) {
  const [state, action] = useActionState(acceptInvite, undefined);
  const fe = state?.fieldErrors ?? {};
  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      {state?.error && <Alert>{state.error}</Alert>}
      <input type="hidden" name="inviteCode" value={inviteCode} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" name="fullName" defaultValue={defaultName} required error={fe.fullName} />
        <Field label="Phone (optional)" name="phone" type="tel" defaultValue={defaultPhone} error={fe.phone} />
      </div>
      <SubmitButton pendingText="Joining…">Join the team</SubmitButton>
    </form>
  );
}
