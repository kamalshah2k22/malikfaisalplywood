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
  showDummyEmail,
  className,
}: {
  tone?: "light" | "dark";
  /** Leaves out the opening hours. */
  compact?: boolean;
  /** Shows the dummy email from lib/site.ts until the real one is set. */
  showDummyEmail?: boolean;
  className?: string;
}) {
  const rows: Row[] = [
    {
      label: "Address",
      value: site.address ? (
        <>
          <span className="block">{site.address.lines.slice(0, -1).join(", ")}</span>
          <span className="block">
            {site.address.lines.at(-1)}, {site.address.city}, {site.address.country}
          </span>
        </>
      ) : null,
      href: site.mapLink,
      external: true,
    },
    { label: "Phone", value: site.phone, href: telHref() },
    { label: "WhatsApp", value: whatsappDisplay(), href: whatsappHref(), external: true },
    { label: "Email", value: site.email ?? (showDummyEmail ? site.emailPlaceholder : null), href: site.email ? `mailto:${site.email}` : null },
    ...(compact ? [] : [{ label: "Hours", value: site.hours } as Row]),
  ];

  const dark = tone === "dark";

  return (
    <dl className={cx("space-y-4 text-[0.95rem]", className)}>
      {rows
        .filter((r) => r.value != null)
        .map((r) => (
          <div key={r.label} className="flex gap-3">
            {/* The icon says what the row is; the word stays for screen readers. */}
            <dt className="shrink-0 pt-1">
              <RowIcon label={r.label} className={cx("h-[1.1rem] w-[1.1rem]", dark ? "text-honey-400" : "text-honey-600")} />
              <span className="sr-only">{r.label}</span>
            </dt>
            <dd className={dark ? "text-cream-100" : "text-walnut-900"}>
              {r.href ? (
                <a
                  href={r.href}
                  {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={cx("transition-colors", dark ? "hover:text-honey-400" : "hover:text-honey-700")}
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
