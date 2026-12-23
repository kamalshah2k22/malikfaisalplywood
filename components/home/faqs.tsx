import { faqs } from "@/lib/content";
import { Container, SectionHeading } from "@/components/ui/primitives";

export function Faqs() {
  return (
    <section aria-labelledby="faq-title" className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        <SectionHeading eyebrow="Questions" title={<span id="faq-title">Before you order</span>} />
        <div className="border-t-2 border-walnut-800">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-cream-300">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-walnut-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="relative h-3.5 w-3.5 shrink-0 text-honey-700">
                  <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current group-open:hidden" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
