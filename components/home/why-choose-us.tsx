import { Check, Factory, Hammer, MapPin, MessagesSquare, Store } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { home } from "@/lib/content";
import { site } from "@/lib/site";
import { Container, SectionHeading, buttonClass } from "@/components/ui/primitives";

/** Same order as home.whyChooseUs. */
const icons = [Factory, Hammer, MessagesSquare, Store];

/** Trust section. Confirmed points only; hidden while there are none. */
export function WhyChooseUs() {
  const items = home.whyChooseUs;
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="why-title" className="bg-walnut-900 py-20 text-honey-200 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        <div>
          <SectionHeading
            light
            eyebrow="Why Malik Faisal"
            title={<span id="why-title">What you can expect from us</span>}
          />
          {site.mapLink && (
            <a
              href={site.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("outlineLight", "md", "mt-8")}
            >
              <MapPin aria-hidden="true" className="h-5 w-5" /> Find the store on Google Maps
            </a>
          )}
        </div>
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {items.map((item, i) => {
            const Icon = icons[i] ?? Check;
            return (
              <Reveal as="li" key={item.title} delay={(i % 2) * 90} className="border-t border-walnut-600 pt-6">
                <Icon aria-hidden="true" strokeWidth={1.5} className="mb-4 h-8 w-8 text-honey-400" />
                <h3 className="text-[1.4rem] font-medium text-cream-50">{item.title}</h3>
                <p className="mt-2">{item.body}</p>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
