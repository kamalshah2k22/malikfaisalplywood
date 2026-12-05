import type { ReactNode } from "react";
import { site, telHref, whatsappHref } from "@/lib/site";
import { cx, PendingInline } from "@/components/ui/primitives";

type Row = { label: string; value: ReactNode | null; href?: string | null; external?: boolean };

/** Contact details from lib/site.ts. Unconfirmed values show a "To be confirmed" marker. */
export function ContactList({
  tone = "light",
  compact,
  className,
}: {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}) {
  const rows: Row[] = [
    {
      label: "Address",
      value: site.address ? (
        <>
          {site.address.lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
          <span className="block">
            {site.address.city}, {site.address.country}
          </span>
        </>
      ) : null,
      href: site.mapLink,
      external: true,
    },
    { label: "Phone", value: site.phone, href: telHref() },
    { label: "WhatsApp", value: site.whatsapp ? `+${site.whatsapp}` : null, href: whatsappHref(), external: true },
    { label: "Email", value: site.email, href: site.email ? `mailto:${site.email}` : null },
    ...(compact ? [] : [{ label: "Hours", value: site.hours } as Row]),
  ];

  const dark = tone === "dark";

  return (
    <dl className={cx("space-y-4 text-[0.95rem]", className)}>
      {rows.map((r) => (
        <div key={r.label} className={compact ? "" : "grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4"}>
          <dt
            className={cx(
              "text-xs font-semibold uppercase tracking-[0.14em]",
              dark ? "text-cream-200/75" : "text-muted",
            )}
          >
            {r.label}
          </dt>
          <dd className={cx(compact && "mt-0.5", dark ? "text-cream-100" : "text-walnut-900")}>
            {r.value == null ? (
              <PendingInline onDark={dark} />
            ) : r.href ? (
              <a
                href={r.href}
                {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="underline decoration-honey-500/50 underline-offset-4 transition-colors hover:decoration-honey-500"
              >
                {r.value}
              </a>
            ) : (
              r.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
