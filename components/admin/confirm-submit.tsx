"use client";

import { useFormStatus } from "react-dom";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/primitives";

/** Submit button that asks for confirmation before destructive actions. */
export function ConfirmSubmit({
  children,
  message = "Are you sure? This cannot be undone.",
  className,
}: {
  children: ReactNode;
  message?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
      className={
        className ??
        buttonClass("ghost", "sm", "border-danger/40 text-danger hover:border-danger hover:bg-danger/5")
      }
    >
      {pending ? "Working…" : children}
    </button>
  );
}
