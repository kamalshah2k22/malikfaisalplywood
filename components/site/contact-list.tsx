import type { ReactNode } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { site, telHref, whatsappDisplay, whatsappHref } from "@/lib/site";
import { cx } from "@/components/ui/primitives";

type Row = { label: string; value: ReactNode | null; href?: string | null; external?: boolean };

function RowIcon({ label, className }: { label: string; className: string }) {
  if (label === "WhatsApp") return <WhatsAppIcon className={className} />;
  const Icon = label === "Address" ? MapPin : label === "Phone" ? Phone : label === "Email" ? Mail : Clock;
  return <Icon aria-hidden="true" className={className} />;
}

/** Contact details from lib/site.ts. Values that are not set are left out. */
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
    { label: "WhatsApp", value: whatsappDisplay(), href: whatsappHref(), external: true },
    { label: "Email", value: site.email ?? (compact ? site.emailPlaceholder : null), href: site.email ? `mailto:${site.email}` : null },
    ...(compact ? [] : [{ label: "Hours", value: site.hours } as Row]),
  ];

  const dark = tone === "dark";

  return (
    <dl className={cx("space-y-4 text-[0.95rem]", className)}>
      {rows
        .filter((r) => r.value != null)
        .map((r) => (
          <div key={r.label} className={compact ? "" : "grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4"}>
            <dt
              className={cx(
                "flex items-center gap-2 text-sm font-semibold sm:self-start",
                dark ? "text-cream-200/75" : "text-muted",
              )}
            >
              <RowIcon label={r.label} className={cx("h-4 w-4 shrink-0", dark ? "text-honey-400" : "text-honey-600")} />
              {r.label}
            </dt>
            <dd className={cx(compact && "mt-0.5", dark ? "text-cream-100" : "text-walnut-900")}>
              {r.href ? (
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
