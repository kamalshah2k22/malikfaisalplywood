import type { ReactNode } from "react";
import { PageHeader } from "@/components/site/page-header";
import { ContactList } from "@/components/site/contact-list";
import { Container } from "@/components/ui/primitives";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Layout shared by the privacy and terms pages. */
export function LegalPage({
  href,
  title,
  accent,
  intro,
  updated,
  sections,
}: {
  href: string;
  title: string;
  accent: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  const all = [
    ...sections,
    {
      id: "contact",
      title: "Contact us",
      body: (
        <>
          <p>For any question about this page, message us on WhatsApp or visit the store.</p>
          <ContactList className="mt-5" />
        </>
      ),
    },
  ];
  return (
    <>
      <PageHeader crumbs={[{ href, label: title }]} title={title} accent={accent} intro={intro} image="/images/banner-boards.webp" />
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_2.6fr] lg:gap-20 lg:py-24">
        <nav aria-labelledby="on-this-page" className="self-start max-lg:hidden lg:sticky lg:top-10">
          <h2 id="on-this-page" className="font-sans text-sm font-semibold tracking-normal text-honey-700">
            On this page
          </h2>
          <ul className="mt-4 border-l border-sand-400">
            {all.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="block py-1.5 pl-4 text-[0.95rem] text-muted transition-colors hover:text-walnut-900"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-muted">Last updated: {updated}</p>
          {all.map((s) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="mt-9 scroll-mt-8 border-t border-cream-300 pt-8"
            >
              <h2 id={`${s.id}-title`} className="text-2xl font-medium">
                {s.title}
              </h2>
              <div className="mt-3 space-y-3 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-honey-600">
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
