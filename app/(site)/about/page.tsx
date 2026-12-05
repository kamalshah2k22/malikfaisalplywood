import type { Metadata } from "next";
import { about } from "@/lib/content";
import { site } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container, Pending } from "@/components/ui/primitives";
import { GrainTexture, PlyEdge } from "@/components/ui/grain";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.name} — our story, vision, mission and the values behind our plywood.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <header className="border-b border-cream-300 bg-cream-50">
        <Container className="py-12 sm:py-16">
          <Breadcrumbs items={[{ href: "/about", label: "About" }]} />
          <h1 className="mt-8 max-w-3xl text-[2.6rem] font-medium sm:text-[3.4rem]">About {site.name}</h1>
        </Container>
      </header>

      {/* Story — long-form, so a reading column beside a material panel */}
      <section aria-labelledby="story-title" className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="relative hidden lg:block" aria-hidden="true">
            <div className="sticky top-28">
              <GrainTexture tone="oak" seed={8} vertical className="block aspect-[3/4] w-full rounded-xs" />
              <PlyEdge plies={13} tone="oak" className="block h-6 w-full" />
              <p className="mt-2 text-xs text-muted">Illustrative texture · factory photography pending</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 id="story-title" className="mt-4 text-[2rem] font-medium sm:text-[2.6rem]">
              How we started
            </h2>
            {about.story.length ? (
              <div className="prose-wood mt-6 text-lg text-walnut-900/90">
                {about.story.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            ) : (
              <Pending className="mt-6">
                the company story in the owner&apos;s words — how the business began, who runs it, what it makes
                and where. Nothing will be published here until it is supplied and approved.
              </Pending>
            )}

            {about.facts.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-cream-300 bg-cream-300 sm:grid-cols-3">
                {about.facts.map((f) => (
                  <div key={f.label} className="bg-cream-50 p-5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{f.label}</dt>
                    <dd className="mt-1 font-serif text-2xl text-walnut-900">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </Container>
      </section>

      {/* Vision & Mission — two statements, set as a facing pair on dark */}
      <section aria-labelledby="vm-title" className="bg-walnut-900 text-cream-100">
        <Container className="py-16 sm:py-24">
          <h2 id="vm-title" className="sr-only">
            Vision and mission
          </h2>
          <div className="grid gap-px bg-cream-50/10 md:grid-cols-2">
            {(
              [
                ["Vision", about.vision],
                ["Mission", about.mission],
              ] as const
            ).map(([label, text]) => (
              <div key={label} className="bg-walnut-900 py-8 md:px-10 md:first:pl-0">
                <p className="eyebrow eyebrow-light">{label}</p>
                {text ? (
                  <p className="mt-5 font-serif text-2xl leading-snug text-cream-50 sm:text-[1.9rem]">{text}</p>
                ) : (
                  <p className="mt-5 rounded-xs border border-dashed border-honey-400/50 px-4 py-3 text-sm text-cream-200/80">
                    <span className="font-semibold text-honey-400">To be confirmed:</span> the{" "}
                    {label.toLowerCase()} statement, in the owner&apos;s words.
                  </p>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values — short principles, a numbered list */}
      <section aria-labelledby="values-title" className="py-16 sm:py-24">
        <Container>
          <p className="eyebrow">Our values</p>
          <h2 id="values-title" className="mt-4 text-[2rem] font-medium sm:text-[2.6rem]">
            What we hold to
          </h2>
          {about.values.length ? (
            <ol className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {about.values.map((v, i) => (
                <li key={v.title} className="border-t-2 border-walnut-800 pt-5">
                  <span className="font-serif text-sm tabular-nums text-honey-700">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-xl font-medium">{v.title}</h3>
                  <p className="mt-2 text-muted">{v.body}</p>
                </li>
              ))}
            </ol>
          ) : (
            <Pending className="mt-8 max-w-2xl">the company&apos;s values, written or approved by the owner.</Pending>
          )}
        </Container>
      </section>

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

      <CtaBand showSteps={false} />
    </>
  );
}
