import { home } from "@/lib/content";
import { Container, SectionHeading } from "@/components/ui/primitives";

/** Trust section. Confirmed differentiators only; hidden while there are none. */
export function WhyChooseUs() {
  const items = home.whyChooseUs;
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="why-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Why Malik Faisal" title={<span id="why-title">Why buyers choose us</span>} />
          <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <li key={item.title} className="border-t border-walnut-800 pt-5">
                <span className="font-serif text-sm text-honey-700 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-xl font-medium">{item.title}</h3>
                <p className="mt-2 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
      </Container>
    </section>
  );
}
