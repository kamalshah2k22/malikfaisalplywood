import type { ReactNode } from "react";
import type { InquiryStatus } from "@/lib/types";
import { cx } from "@/components/ui/primitives";

export function AdminTitle({ title, children, intro }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[2rem] font-medium">{title}</h1>
        {intro && <p className="mt-1 text-muted">{intro}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

const statusStyles: Record<string, string> = {
  new: "bg-honey-500 text-walnut-950",
  contacted: "bg-cream-300 text-walnut-900",
  closed: "bg-walnut-800/10 text-muted",
  published: "bg-success/15 text-success",
  draft: "bg-cream-300 text-walnut-800",
};

export function Badge({ value }: { value: InquiryStatus | "published" | "draft" | string }) {
  return (
    <span
      className={cx(
        "inline-block rounded-xs px-2 py-0.5 text-xs font-semibold uppercase tracking-wide",
        statusStyles[value] ?? "bg-cream-300",
      )}
    >
      {value}
    </span>
  );
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("border border-cream-300 bg-cream-50", className)}>{children}</div>;
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Karachi",
  }).format(new Date(iso));
}

export function FormMessage({ state }: { state: { ok?: boolean; message?: string } }) {
  if (!state.message) return null;
  return (
    <p
      aria-live="polite"
      className={cx(
        "border-l-2 px-3 py-2 text-sm",
        state.ok ? "border-success bg-success/10 text-success" : "border-danger bg-danger/5 text-danger",
      )}
    >
      {state.message}
    </p>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm text-danger">
      {message}
    </p>
  );
}
