import type { Metadata } from "next";
import { about } from "@/lib/content";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/site/page-header";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { LoopVideo } from "@/components/ui/loop-video";
import { ContactList } from "@/components/site/contact-list";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} makes and supplies plywood and wood boards from its store in G-9, Islamabad.`,
  alternates: { canonical: "/about" },
};

const statements = [
  { label: "Vision", text: about.vision },
  { label: "Mission", text: about.mission },
].filter((s) => s.text);

/** Story, statements, values and certifications appear only once the owner supplies them (lib/content.ts). */
export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/about", label: "About" }]}
        title={`About ${site.shortName}`}
        accent={site.shortName}
        intro="A plywood and hardware store in G-9, Islamabad. We make boards and supply them too."
        points={["We make and supply", "Boards and hardware", "Advice before you buy"]}
        image="/images/category-marine.webp"
      />

      <WhyChooseUs tone="light" />

      <section aria-labelledby="who-title" className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <figure>
            <LoopVideo
              webm="/video/plywood-making.webm"
              mp4="/video/plywood-making.mp4"
              poster="/images/plywood-making.webp"
              sizes="(min-width: 1024px) 660px, 100vw"
              label="Thin layers of wood ready to be pressed into one plywood board"
              className="aspect-[4/3] rounded-sm"
            />
            <figcaption className="mt-4 text-muted">
              How plywood is made: thin layers of wood, glued and pressed together.
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 id="who-title" className="mt-4 text-[2rem] font-medium sm:text-[2.6rem]">
              Plywood and hardware in G-9, Islamabad
            </h2>
            <div className="prose-wood mt-6 text-lg text-walnut-900/90">
              {about.story.length ? (
                about.story.map((para, i) => <p key={i}>{para}</p>)
              ) : (
                <>
                  <p>
                    {site.name} makes and supplies plywood and wood boards for furniture, homes, offices and
                    construction.
                  </p>
                  <p>
                    Tell us what you are building. We will help you choose the right board and thickness.
                  </p>
                </>
              )}
            </div>
            <ContactList className="mt-10" />
            <ButtonLink href="/products" variant="ghost" className="mt-8">
              See our products
            </ButtonLink>

            {about.facts.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-cream-300 bg-cream-300 sm:grid-cols-3">
                {about.facts.map((f) => (
                  <div key={f.label} className="bg-cream-50 p-5">
                    <dt className="text-sm font-semibold text-muted">{f.label}</dt>
                    <dd className="mt-1 font-serif text-2xl text-walnut-900">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </Container>
      </section>

      {statements.length > 0 && (
        <section aria-labelledby="vm-title" className="bg-walnut-900 text-cream-100">
          <Container className="py-16 sm:py-24">
            <h2 id="vm-title" className="sr-only">
              Vision and mission
            </h2>
            <div className="grid gap-10 md:grid-cols-2">
              {statements.map((s) => (
                <div key={s.label}>
                  <p className="eyebrow eyebrow-light">{s.label}</p>
                  <p className="mt-5 font-serif text-2xl leading-snug text-cream-50 sm:text-[1.9rem]">{s.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {about.values.length > 0 && (
        <section aria-labelledby="values-title" className="py-16 sm:py-24">
          <Container>
            <p className="eyebrow">Our values</p>
            <h2 id="values-title" className="mt-4 text-[2rem] font-medium sm:text-[2.6rem]">
              What we hold to
            </h2>
            <ol className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {about.values.map((v) => (
                <li key={v.title} className="border-t-2 border-walnut-800 pt-5">
                  <h3 className="text-xl font-medium">{v.title}</h3>
                  <p className="mt-2 text-muted">{v.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      )}

      {/* Certifications — only rendered when real ones exist */}
      {about.certifications.length > 0 && (
        <section aria-labelledby="cert-title" className="border-t border-cream-300 py-16 sm:py-24">
          <Container>
            <p className="eyebrow">Certifications</p>
            <h2 id="cert-title" className="mt-4 text-[2rem] font-medium">
              Standards &amp; certifications
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {about.certifications.map((c) => (
                <li key={c.name} className="border border-cream-300 bg-cream-50 p-5">
                  <p className="font-serif text-xl text-walnut-900">{c.name}</p>
                  {c.issuer && <p className="mt-1 text-sm text-muted">{c.issuer}</p>}
                  {c.detail && <p className="mt-3 text-[0.95rem]">{c.detail}</p>}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}
