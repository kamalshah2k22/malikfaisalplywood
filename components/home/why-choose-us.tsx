import { Check, Factory, Hammer, MapPin, MessagesSquare, Store } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { home } from "@/lib/content";
import { site } from "@/lib/site";
import { Container, SectionHeading, buttonClass, cx } from "@/components/ui/primitives";

/** Same order as home.whyChooseUs. */
const icons = [Factory, Hammer, MessagesSquare, Store];

/** Trust section. Confirmed points only; hidden while there are none. */
export function WhyChooseUs({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const items = home.whyChooseUs;
  if (items.length === 0) return null;
  const dark = tone === "dark";
  return (
    <section
      aria-labelledby="why-title"
      className={cx("py-16 sm:py-24", dark ? "bg-walnut-900 text-honey-200" : "bg-cream-200/70 text-walnut-900/90")}
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading
            light={dark}
            eyebrow="Why Malik Faisal"
            title={<span id="why-title">What you can expect from us</span>}
          />
          {site.mapLink && (
            <a
              href={site.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass(dark ? "outlineLight" : "ghost")}
            >
              <MapPin aria-hidden="true" className="h-5 w-5" /> Find the store on Google Maps
            </a>
          )}
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = icons[i] ?? Check;
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 80}
                className={cx("flex gap-4 rounded-sm p-5 sm:flex-col sm:gap-6 sm:p-7", dark ? "bg-walnut-800" : "bg-cream-50")}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xs bg-honey-500 text-ink sm:h-14 sm:w-14">
                  <Icon aria-hidden="true" strokeWidth={1.6} className="h-6 w-6 sm:h-7 sm:w-7" />
                </span>
                <div>
                  <h3 className={cx("text-[1.3rem] font-medium leading-snug", dark ? "text-cream-50" : "text-walnut-900")}>
                    {item.title}
                  </h3>
                  <p className="mt-2">{item.body}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
