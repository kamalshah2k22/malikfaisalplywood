import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { QuickActions } from "@/components/site/quick-actions";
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
      <QuickActions />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HardwareStore",
          name: site.name,
          url: absoluteUrl("/"),
          image: absoluteUrl("/opengraph-image"),
          ...(site.phone || site.whatsapp ? { telephone: site.phone ?? `+${site.whatsapp}` } : {}),
          ...(site.email ? { email: site.email } : {}),
          ...(site.address
            ? {
                address: {
                  "@type": "PostalAddress",
                  streetAddress: site.address.lines.join(", "),
                  addressLocality: site.address.city,
                  addressCountry: "PK",
                },
              }
            : {}),
          ...(site.social.some((s) => s.url) ? { sameAs: site.social.flatMap((s) => s.url ?? []) } : {}),
          ...(site.mapLink ? { hasMap: site.mapLink } : {}),
        }}
      />
    </>
  );
}
