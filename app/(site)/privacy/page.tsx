import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { site } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `What ${site.name} does with the details you share on this website, in the quotation form and on WhatsApp.`,
  alternates: { canonical: "/privacy" },
};

const link = "inline-block py-0.5 font-semibold text-honey-700 underline underline-offset-4";

// Describes what the site really does. Update it when a database, email, analytics or ads are added.
const sections: LegalSection[] = [
  {
    id: "details",
    title: "Details you give us",
    body: (
      <>
        <p>We only receive the details you choose to share, such as:</p>
        <ul>
          <li>Your name, phone or WhatsApp number, and city.</li>
          <li>What you need: the product, thickness, sheet size, quantity and where it will be used.</li>
          <li>Any message, drawing or photo you send us on WhatsApp.</li>
        </ul>
      </>
    ),
  },
  {
    id: "form",
    title: "How the quotation form works",
    body: isSupabaseConfigured ? (
      <p>
        When you submit the form, your details are saved so the store can read your request and reply. You can also send
        the same details on WhatsApp.
      </p>
    ) : (
      <p>
        The form turns your answers into a WhatsApp message. This website does not save them. We receive your request only
        when you open WhatsApp and press send, and you can change the message before you do.
      </p>
    ),
  },
  {
    id: "use",
    title: "How we use your details",
    body: (
      <>
        <ul>
          <li>To answer your question and prepare your quotation.</li>
          <li>To talk to you about an order.</li>
        </ul>
        <p>We do not sell your details.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and tracking",
    body: (
      <p>
        The public pages of this website do not set cookies of their own, and we do not use advertising or visitor
        tracking tools. The Google map on our contact page may set Google&apos;s cookies.
      </p>
    ),
  },
  {
    id: "services",
    title: "Other services we use",
    body: (
      <>
        <ul>
          <li>
            <strong>WhatsApp</strong> carries the messages you send us. See the{" "}
            <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={link}>
              WhatsApp privacy policy
            </a>
            .
          </li>
          <li>
            <strong>Google Maps</strong> shows our location on the contact page. Google receives technical details, such as
            your IP address, when the map loads. See the{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={link}>
              Google privacy policy
            </a>
            .
          </li>
          <li>
            <strong>Vercel</strong> hosts this website. Like any web host, it handles technical details such as your IP
            address and browser type to deliver pages and keep the site secure. See the{" "}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={link}>
              Vercel privacy policy
            </a>
            .
          </li>
        </ul>
        <p>These companies may handle information outside Pakistan.</p>
      </>
    ),
  },
  {
    id: "choices",
    title: "Your choices",
    body: (
      <p>
        You can browse this website without giving us any details. If you have sent us a message, you can ask us what we
        hold about you, or ask us to correct or delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>If we change how this website handles your details, we will update this page and the date at the top.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      href="/privacy"
      title="Privacy Policy"
      accent="Policy"
      intro="What happens to the details you share with us, in plain words."
      updated="24 December 2026"
      sections={sections}
    />
  );
}
