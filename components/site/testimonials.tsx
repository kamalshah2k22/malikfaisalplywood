import { getTestimonials } from "@/lib/catalog";
import { Container, SectionHeading } from "@/components/ui/primitives";

/**
 * Renders only real, published testimonials from Supabase.
 * With none published, the whole section is omitted — never filled with invented quotes.
 */
export async function Testimonials() {
  const items = await getTestimonials();
  if (items.length === 0) return null;

  const [lead, ...rest] = items;

  return (
    <section aria-labelledby="testimonials-title" className="border-t border-cream-300 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="From our customers" title={<span id="testimonials-title">In their words</span>} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <figure className="border-l-2 border-honey-500 pl-6 sm:pl-10">
            <blockquote className="font-serif text-2xl leading-snug text-walnut-900 sm:text-[2rem]">
              “{lead.quote}”
            </blockquote>
            <Attribution name={lead.client_name} company={lead.client_company} />
          </figure>
          {rest.length > 0 && (
            <div className="space-y-8">
              {rest.slice(0, 3).map((t) => (
                <figure key={t.id} className="border-t border-cream-300 pt-6">
                  <blockquote className="text-lg text-walnut-900">“{t.quote}”</blockquote>
                  <Attribution name={t.client_name} company={t.client_company} />
                </figure>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function Attribution({ name, company }: { name: string | null; company: string | null }) {
  if (!name && !company) return null;
  return (
    <figcaption className="mt-5 text-sm text-muted">
      {name && <span className="font-semibold text-walnut-800">{name}</span>}
      {name && company && <span aria-hidden="true"> · </span>}
      {company}
    </figcaption>
  );
}
