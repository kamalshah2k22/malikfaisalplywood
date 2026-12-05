/**
 * Business details for Malik Faisal Plywood.
 *
 * ONLY `name` is confirmed. Every `null` below is waiting on the business
 * owner (see PROJECT_STATE.md → "Awaiting confirmation"). The UI shows a
 * "to be confirmed" marker for null values and hides features that depend on
 * them (e.g. the WhatsApp button stays hidden until `whatsapp` is set).
 * Never replace a null with an invented value.
 */
export type SiteConfig = {
  name: string;
  shortName: string;
  url: string;
  /** International format digits only, e.g. "923001234567". */
  whatsapp: string | null;
  /** Display format, e.g. "+92 300 1234567". */
  phone: string | null;
  email: string | null;
  address: { lines: string[]; city: string; country: string } | null;
  hours: string | null;
  /** Google Maps "Embed a map" src URL. */
  mapEmbedUrl: string | null;
  mapLink: string | null;
};

export const site: SiteConfig = {
  name: "Malik Faisal Plywood",
  shortName: "Malik Faisal",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  whatsapp: null, // TODO(owner): confirm WhatsApp number
  phone: null, // TODO(owner): confirm phone number
  email: null, // TODO(owner): confirm inquiry email
  address: null, // TODO(owner): confirm factory / office address
  hours: null, // TODO(owner): confirm business hours
  mapEmbedUrl: null,
  mapLink: null,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappHref(message?: string) {
  if (!site.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}

export function telHref() {
  return site.phone ? `tel:${site.phone.replace(/[^\d+]/g, "")}` : null;
}

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
