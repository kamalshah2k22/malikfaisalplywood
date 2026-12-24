/**
 * Business details for Malik Faisal Plywood.
 *
 * A `null` is waiting on the business owner (see PROJECT_STATE.md). The UI
 * hides null values and any feature that depends on them.
 * Never replace a null with an invented value.
 */
export type SocialName = "Facebook" | "Instagram" | "LinkedIn";

export type SiteConfig = {
  name: string;
  shortName: string;
  url: string;
  /** International format digits only, e.g. "923001234567". */
  whatsapp: string | null;
  /** Display format, e.g. "+92 300 1234567". */
  phone: string | null;
  email: string | null;
  /** Dummy text shown in the topbar and footer while `email` is null. Never a link, never in search data. */
  emailPlaceholder: string | null;
  /** Full profile addresses. The icon is shown but is not a link while `url` is null. */
  social: { name: SocialName; url: string | null }[];
  address: { lines: string[]; city: string; country: string } | null;
  hours: string | null;
  /** Google Maps embed for the contact page. Needs no API key. */
  mapEmbedUrl: string | null;
  mapLink: string | null;
  /** Opens Google Maps with a route to the store. */
  directionsLink: string | null;
};

/**
 * Public address of the site, used for canonical links, the sitemap, sharing
 * images and structured data. NEXT_PUBLIC_SITE_URL wins; on Vercel the
 * project's production domain is used when it is unset or left on localhost.
 */
function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const isLocal = !configured || /^https?:\/\/(localhost|127\.0\.0\.1)/.test(configured);
  const url = isLocal && vercelDomain ? `https://${vercelDomain}` : configured || "http://localhost:3000";
  return url.replace(/\/+$/, "");
}

const mapQuery = "Malik+Faisal+Plywood+%26+Hardware+Store+G-9+Islamabad";

export const site: SiteConfig = {
  name: "Malik Faisal Plywood and Hardware Store",
  shortName: "Malik Faisal Plywood",
  url: resolveSiteUrl(),
  whatsapp: "923135577597", // given by the owner, 2026-12-23
  phone: null, // TODO(owner): number for voice calls
  email: null, // TODO(owner): real address
  // Dummy at the owner's request. example.com is reserved, so nobody else can receive customers' mail.
  emailPlaceholder: "info@example.com",
  // TODO(owner): profile links
  social: [
    { name: "Facebook", url: null },
    { name: "Instagram", url: null },
    { name: "LinkedIn", url: null },
  ],
  address: { lines: ["Shop 1, Block 94, I&T Centre", "G-9/1"], city: "Islamabad", country: "Pakistan" },
  hours: null, // TODO(owner): sources disagree
  // This search opens the store's own Google listing. Check the pin again if the wording changes.
  mapEmbedUrl: `https://www.google.com/maps?q=${mapQuery}&z=16&hl=en&output=embed`,
  mapLink: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  directionsLink: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Shown at the bottom of the footer. */
export const legal = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of use" },
] as const;

export function whatsappHref(message?: string) {
  if (!site.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}

/** WhatsApp number as people in Pakistan write it, e.g. "0313 5577597". */
export function whatsappDisplay() {
  return site.whatsapp ? site.whatsapp.replace(/^92(\d{3})(\d+)$/, "0$1 $2") : null;
}

export function telHref() {
  return site.phone ? `tel:${site.phone.replace(/[^\d+]/g, "")}` : null;
}

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
