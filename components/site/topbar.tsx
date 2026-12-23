import { Mail, MapPin, Phone } from "lucide-react";
import { site, telHref, whatsappDisplay, whatsappHref } from "@/lib/site";
import { Container } from "@/components/ui/primitives";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const link =
  "inline-flex min-h-10 items-center gap-2.5 underline-offset-4 transition-colors hover:text-honey-700 hover:underline";
const icon = "h-[1.1rem] w-[1.1rem] shrink-0 text-honey-700";

/** Cream strip above the header: address on the left, ways to reach the store on the right. */
export function Topbar() {
  const wa = whatsappHref("Hello, I found you on your website. I would like to ask about your products.");
  const area = site.address?.lines.at(-1);
  const tel = telHref();
  return (
    <aside aria-label="Store details" className="bg-cream-200 text-sm font-medium text-walnut-800 md:text-[0.95rem]">
      <Container className="flex min-h-10 items-center justify-between gap-4 md:min-h-12">
        {site.address && (
          <a href={site.mapLink ?? "/contact"} target="_blank" rel="noopener noreferrer" className={link}>
            <MapPin aria-hidden="true" className={icon} />
            <span className="md:hidden">
              {area}, {site.address.city}
            </span>
            <span className="max-md:hidden">
              {site.address.lines.join(", ")}, {site.address.city}, {site.address.country}
            </span>
          </a>
        )}
        <div className="flex items-center gap-7">
          {/* Phone and email appear here once they are set in lib/site.ts. */}
          {tel && (
            <a href={tel} className={`${link} max-md:hidden`}>
              <Phone aria-hidden="true" className={icon} />
              {site.phone}
            </a>
          )}
          {site.email && (
            <a href={`mailto:${site.email}`} className={`${link} max-lg:hidden`}>
              <Mail aria-hidden="true" className={icon} />
              {site.email}
            </a>
          )}
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className={link}>
              <WhatsAppIcon className="h-[1.1rem] w-[1.1rem] shrink-0 text-[#1f7a4d]" />
              <span className="sr-only">WhatsApp </span>
              {whatsappDisplay()}
            </a>
          )}
        </div>
      </Container>
    </aside>
  );
}
