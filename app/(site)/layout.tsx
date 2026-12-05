import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { JsonLd } from "@/components/ui/json-ld";
import { absoluteUrl, site } from "@/lib/site";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: absoluteUrl("/"),
          ...(site.phone || site.email
            ? {
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "sales",
                  ...(site.phone ? { telephone: site.phone } : {}),
                  ...(site.email ? { email: site.email } : {}),
                },
              }
            : {}),
        }}
      />
    </>
  );
}
