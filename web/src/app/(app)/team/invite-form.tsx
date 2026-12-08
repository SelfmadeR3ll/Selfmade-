"use client";

import { useActionState, useState } from "react";
import { Check, Copy } from "lucide-react";
import { createInvite } from "./actions";
import { Alert, Button, Field, Select } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";

export function InviteForm({ canInviteManagers }: { canInviteManagers: boolean }) {
  const [state, action] = useActionState(createInvite, undefined);
  const fe = state?.fieldErrors ?? {};
  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      {state?.error && <Alert>{state.error}</Alert>}
      {state?.ok && <Alert tone="success">{state.ok}</Alert>}
      <div className="grid gap-4 sm:grid-cols-[1fr_200px_auto] sm:items-end">
        <Field label="Their name" name="fullName" placeholder="e.g. Marcus Lee" required error={fe.fullName} />
        <Select label="Role" name="role" defaultValue="employee">
          <option value="employee">Driver / team member</option>
          {canInviteManagers && <option value="manager">Manager</option>}
        </Select>
        <SubmitButton pendingText="Creating…">Create invite link</SubmitButton>
      </div>
    </form>
  );
}

export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      type="button"
      variant="secondary"
      onClick={async () => {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      {copied ? <Check className="size-4 text-brand-600" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      {copied ? "Copied" : "Copy link"}
    </Button>
  );
}
