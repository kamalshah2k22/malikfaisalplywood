import { whatsappHref } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { BackToTop } from "./back-to-top";

/** Floating buttons, bottom right: back to top, and WhatsApp once the number is set in lib/site.ts. */
export function QuickActions() {
  const href = whatsappHref("Hello, I found you on your website. I would like to ask about your products.");
  return (
    <aside
      aria-label="Quick actions"
      className="pointer-events-none fixed bottom-5 right-5 z-30 flex items-center gap-3 *:pointer-events-auto sm:bottom-7 sm:right-7"
    >
      <BackToTop />
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-[0_6px_20px_-6px_rgba(34,27,20,0.55)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#19663f] sm:h-16 sm:w-16"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      )}
    </aside>
  );
}
