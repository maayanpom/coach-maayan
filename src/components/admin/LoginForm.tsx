"use client";

import { useActionState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";

import { signIn, type SignInState } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";

export function LoginForm() {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, null);

  return (
    <form action={action} className="space-y-5">
      <div>
        <Label htmlFor="admin-email">אימייל</Label>
        <Input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="username"
          dir="ltr"
          className="text-start"
          defaultValue={state?.email}
          required
        />
      </div>
      <div>
        <Label htmlFor="admin-password">סיסמה</Label>
        <Input id="admin-password" name="password" type="password" autoComplete="current-password" dir="ltr" required />
      </div>
      <div role="alert" className="empty:hidden">
        {state?.error && (
          <p className="flex items-center gap-2 rounded-lg bg-accent-soft/60 p-3 text-sm text-accent-strong">
            <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
            {state.error}
          </p>
        )}
      </div>
      <Button type="submit" className="w-full" disabled={pending}>
        {pending && <Loader2 aria-hidden="true" className="animate-spin" />}
        כניסה
      </Button>
    </form>
  );
}
