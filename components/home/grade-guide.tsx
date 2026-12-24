import { Droplet } from "lucide-react";
import { gradeGuide } from "@/lib/content";
import { Container, SectionHeading } from "@/components/ui/primitives";

/**
 * Buyer's guide to bonding grades. Content is a comparison, so it is laid out
 * as one: three columns on a shared moisture-exposure scale.
 */
export function GradeGuide() {
  return (
    <section aria-labelledby="grade-title" className="bg-cream-200/70 py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Buyer's guide"
              title={<span id="grade-title">Which plywood can handle water?</span>}
              intro={
                <p>
                  Plywood comes in three common types: MR, BWR and BWP. The difference is the glue inside. Choose the
                  right one for your room and you save money and trouble later.
                </p>
              }
            />
            <p className="mt-6 text-sm text-muted">
              This is a general guide. Ask us which types we have for each product.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden border border-cream-300 bg-cream-300 md:grid-cols-3">
            {gradeGuide.map((g) => (
              <article key={g.code} className="flex flex-col bg-cream-50 p-6">
                <p className="font-serif text-4xl font-semibold text-walnut-800">{g.code}</p>
                <h3 className="mt-1 font-sans text-sm font-semibold text-honey-700">{g.name}</h3>
                <div className="mt-5" aria-label={`Water: ${g.exposure} of 3`} role="img">
                  <div className="flex gap-1.5">
                    {[1, 2, 3].map((n) => (
                      <Droplet
                        key={n}
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className={`h-6 w-6 ${n <= g.exposure ? "fill-honey-500 text-honey-600" : "text-sand-400"}`}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 text-sm text-muted">How much water it can handle</p>
                </div>
                <dl className="mt-5 space-y-4 text-[0.95rem]">
                  <div>
                    <dt className="font-semibold text-walnut-900">Use it for</dt>
                    <dd className="mt-1 text-muted">{g.use}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-walnut-900">Not for</dt>
                    <dd className="mt-1 text-muted">{g.avoid}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
