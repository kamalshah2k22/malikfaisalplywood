import type { Metadata } from "next";
import { Suspense } from "react";
import { getCatalog } from "@/lib/catalog";
import { site, telHref, whatsappHref } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container, buttonClass } from "@/components/ui/primitives";
import { ContactList } from "@/components/site/contact-list";
import { InquiryForm, type ProductOption } from "@/components/site/inquiry-form";
import { PlyEdge } from "@/components/ui/grain";

export const metadata: Metadata = {
  title: "Get a Quotation",
  description: `Ask ${site.name} for plywood and hardware prices and availability. Message us on WhatsApp or visit the store in G-9, Islamabad.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { categories } = await getCatalog();
  const productOptions: ProductOption[] = [
    ...categories.map((c) => ({
      group: c.name,
      options: c.products.length ? c.products.map((p) => p.name) : [c.name],
    })),
    { group: "Hardware", options: ["Hardware"] },
  ];

  const wa = whatsappHref("Hello, I found you on your website. I would like to ask about your products.");
  const tel = telHref();

  return (
    <>
      <header className="border-b border-cream-300 bg-cream-50">
        <Container className="py-12 sm:py-16">
          <Breadcrumbs items={[{ href: "/contact", label: "Contact" }]} />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h1 className="text-[2.6rem] font-medium sm:text-[3.4rem]">Talk to us</h1>
            <p className="text-lg text-muted">
              For prices, sizes or stock, message us on WhatsApp or fill in the form.
            </p>
          </div>
        </Container>
      </header>

      <Container className="grid gap-14 py-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20 lg:py-20">
        <aside aria-labelledby="direct-title">
          <h2 id="direct-title" className="text-2xl font-medium">
            Reach us directly
          </h2>
          <ContactList className="mt-8" />

          {(wa || tel) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "md")}>
                  Chat on WhatsApp
                </a>
              )}
              {tel && (
                <a href={tel} className={buttonClass("ghost", "md")}>
                  Call us
                </a>
              )}
            </div>
          )}

          {site.mapEmbedUrl ? (
            <iframe
              title={`Map showing the location of ${site.name}`}
              src={site.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-10 aspect-[4/3] w-full rounded-xs border border-cream-300"
            />
          ) : (
            site.mapLink && (
              <a
                href={site.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("ghost", "md", "mt-3")}
              >
                Find us on Google Maps
              </a>
            )
          )}
        </aside>

        <section id="inquiry" aria-labelledby="inquiry-title" className="scroll-mt-28">
          <div className="border border-cream-300 bg-cream-50">
            <PlyEdge plies={7} tone="birch" className="block h-2 w-full" />
            <div className="p-6 sm:p-10">
              <h2 id="inquiry-title" className="text-[2rem] font-medium">
                Get a quotation
              </h2>
              <p className="mt-2 text-muted">
                Fill in what you know. We put it into a WhatsApp message for you to check and send.
              </p>
              <Suspense fallback={<InquiryForm className="mt-8" productOptions={productOptions} />}>
                <PrefilledForm searchParams={searchParams} productOptions={productOptions} />
              </Suspense>
            </div>
          </div>
        </section>
      </Container>
    </>
  );
}

async function PrefilledForm({
  searchParams,
  productOptions,
}: {
  searchParams: PageProps<"/contact">["searchParams"];
  productOptions: ProductOption[];
}) {
  const params = await searchParams;
  const text = (key: string, max: number) => {
    const v = params[key];
    return typeof v === "string" ? v.slice(0, max) : undefined;
  };
  const grade = text("grade", 80);
  const defaults = {
    product_interest: text("product", 200),
    use: text("use", 80),
    message: grade ? `Suggested grade: ${grade}` : undefined,
  };
  return <InquiryForm className="mt-8" productOptions={productOptions} defaults={defaults} />;
}
