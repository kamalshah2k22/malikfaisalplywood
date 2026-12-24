import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { getCatalog } from "@/lib/catalog";
import { site, telHref, whatsappDisplay, whatsappHref } from "@/lib/site";
import { ClipboardList, Lightbulb, MapPin, Navigation, Phone, Store } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { Arrow, Container, SectionHeading, buttonClass } from "@/components/ui/primitives";
import { ContactList } from "@/components/site/contact-list";
import { InquiryForm, type ProductOption } from "@/components/site/inquiry-form";
import { PlyEdge } from "@/components/ui/grain";

export const metadata: Metadata = {
  title: "Get a Quotation",
  description: `Ask ${site.name} for plywood and hardware prices and availability. Message us on WhatsApp or visit the store in G-9, Islamabad.`,
  alternates: { canonical: "/contact" },
};

const steps = [
  { title: "Tell us what you need", body: "The board, thickness, sheet size and number of sheets, or just the work you are doing." },
  { title: "Check it and send it", body: "Your details open as a WhatsApp message. Nothing is sent until you press send." },
  { title: "We reply with a price", body: "We tell you our stock, sizes and prices, and answer your questions." },
];

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { categories } = await getCatalog();
  const productOptions: ProductOption[] = [
    ...categories.map((c) => ({
      group: c.name,
      options: [c.name, ...c.products.map((p) => p.name)],
    })),
    { group: "Hardware", options: ["Hardware"] },
  ];

  const wa = whatsappHref("Hello, I found you on your website. I would like to ask about your products.");
  const tel = telHref();

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/contact", label: "Contact" }]}
        title="Talk To Us"
        accent="To Us"
        intro="Ask us for prices, sizes or stock. Send a WhatsApp message or fill in the form."
        image="/images/category-flexible.webp"
      />

      <Container as="section" className="pt-10 sm:pt-14">
        <h2 className="sr-only">Ways to reach us</h2>
        <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
          {wa && (
            <ContactCard
              icon={<WhatsAppIcon className="h-7 w-7" />}
              title="Message us"
              value={whatsappDisplay()}
              note="Send your list, a drawing or a photo."
              action="Start a chat"
              href={wa}
              external
            />
          )}
          {tel && (
            <ContactCard
              icon={<Phone aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />}
              title="Phone"
              value={site.phone}
              note="Speak to us about your order."
              action="Call us"
              href={tel}
            />
          )}
          {site.address && (
            <ContactCard
              icon={<Store aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />}
              title="Visit the store"
              value={`${site.address.lines.at(-1)}, ${site.address.city}`}
              note="See the boards before you buy."
              action="See the map"
              href="#visit"
            />
          )}
          <ContactCard
            icon={<ClipboardList aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />}
            title="Quotation"
            value="Fill in the form"
            note="Best when you need several sizes or boards."
            action="Go to the form"
            href="#inquiry"
          />
        </ul>
      </Container>

      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-24">
        <div className="self-start lg:sticky lg:top-10">
          <SectionHeading eyebrow="How it works" title="From your list to a price" />
          <ol className="mt-9">
            {steps.map((step, i) => (
              <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="absolute bottom-0 left-[1.3125rem] top-11 w-px bg-sand-400" />
                )}
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-walnut-800 font-serif text-lg text-honey-200"
                >
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="text-xl font-medium">{step.title}</h3>
                  <p className="mt-1.5 text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-sm border border-cream-300 bg-cream-200/60 p-6">
            <h3 className="flex items-center gap-3 text-xl font-medium">
              <Lightbulb aria-hidden="true" className="h-6 w-6 shrink-0 text-honey-700" strokeWidth={1.5} />
              Not sure which board?
            </h3>
            <p className="mt-2 text-muted">
              Leave the product as &quot;Not sure yet&quot; and tell us what you are building, or choose your work in our
              short guide.
            </p>
            <Link
              href="/#find-your-board"
              className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-honey-700 underline-offset-4 hover:underline"
            >
              Find your board <Arrow />
            </Link>
          </div>
        </div>

        <section id="inquiry" aria-labelledby="inquiry-title" className="scroll-mt-8 max-lg:order-first">
          <div className="overflow-hidden rounded-sm border border-cream-300 bg-cream-50 shadow-[0_24px_60px_-36px_rgba(36,24,16,0.45)]">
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

      {site.address && (
        <section id="visit" aria-labelledby="visit-title" className="bg-walnut-900 py-14 text-honey-200 sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                light
                eyebrow="Visit the store"
                title={<span id="visit-title">Find us in {site.address.lines.at(-1)}</span>}
              />
              <ContactList tone="dark" className="mt-8" />
              <div className="mt-9 flex flex-wrap gap-3">
                {site.directionsLink && (
                  <a
                    href={site.directionsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("onDark", "lg", "max-sm:w-full")}
                  >
                    <Navigation aria-hidden="true" className="h-5 w-5" /> Get directions
                  </a>
                )}
                {site.mapLink && (
                  <a
                    href={site.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("outlineLight", "lg", "max-sm:w-full")}
                  >
                    <MapPin aria-hidden="true" className="h-5 w-5" /> Open in Google Maps
                  </a>
                )}
              </div>
            </div>
            {site.mapEmbedUrl && (
              <iframe
                title={`Google map showing ${site.name}`}
                src={site.mapEmbedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[26rem] w-full rounded-sm border border-honey-500/30 bg-walnut-800 lg:h-[32rem]"
              />
            )}
          </Container>
        </section>
      )}
    </>
  );
}

function ContactCard({
  icon,
  title,
  value,
  note,
  action,
  href,
  external,
}: {
  icon: ReactNode;
  title: string;
  value: ReactNode;
  note: string;
  action: string;
  href: string;
  external?: boolean;
}) {
  return (
    <li className="group relative flex gap-5 rounded-sm md:max-lg:flex-col border border-cream-300 bg-cream-50 p-5 transition-[border-color,box-shadow] duration-200 has-[a:hover]:border-honey-500 has-[a:hover]:shadow-[0_18px_40px_-26px_rgba(36,24,16,0.6)] sm:p-7">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-walnut-800 text-honey-400">{icon}</span>
      <div className="min-w-0">
        <h3 className="font-sans text-sm font-semibold tracking-normal text-honey-700">{title}</h3>
        <p className="mt-0.5 font-serif text-[1.35rem] font-medium leading-tight text-walnut-800">{value}</p>
        <p className="mt-1.5 text-[0.95rem] text-muted">{note}</p>
        {/* The link covers the whole card. */}
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="mt-3 inline-flex items-center gap-2 text-[0.95rem] font-semibold text-honey-700 after:absolute after:inset-0"
        >
          {action} <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      </div>
    </li>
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
