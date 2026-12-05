"use client";

import { useActionState } from "react";
import { signIn, type FormState } from "../actions";
import { Button } from "@/components/ui/primitives";

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, {});
  return (
    <form action={action} className="space-y-5">
      <div aria-live="polite">
        {state.message && (
          <p className="border-l-2 border-danger bg-danger/5 px-3 py-2 text-sm text-danger">{state.message}</p>
        )}
      </div>
      <div>
        <label htmlFor="email" className="label">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required className="field" />
      </div>
      <div>
        <label htmlFor="password" className="label">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="field"
        />
      </div>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
