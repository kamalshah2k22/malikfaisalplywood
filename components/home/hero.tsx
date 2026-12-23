import { getImageProps } from "next/image";
import { home } from "@/lib/content";
import { whatsappHref } from "@/lib/site";
import { Arrow, ButtonLink, Container, buttonClass } from "@/components/ui/primitives";
import { PlyEdge } from "@/components/ui/grain";
import { HeroVideo } from "./hero-video";

/** Full-width hero. Text sits on a dark layer so it stays readable over any frame of the film. */
export function Hero() {
  const wa = whatsappHref("Hello, I found you on your website. I would like a quotation.");
  return (
    <section className="relative isolate overflow-hidden bg-walnut-950 text-cream-100">
      <HeroPoster />
      <HeroVideo />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-walnut-950 from-45% via-walnut-950/85 via-65% to-walnut-950/10 md:bg-linear-to-r md:from-walnut-950 md:from-25% md:via-walnut-950/85 md:via-50% md:to-walnut-950/5"
      />
      <Container className="relative z-10 flex min-h-[calc(100svh-4.5rem)] items-end pb-14 pt-[30svh] md:min-h-[min(calc(100svh-4.5rem),46rem)] md:items-center md:py-20">
        <div className="max-w-xl">
          <p className="eyebrow eyebrow-light">Plywood and hardware, Islamabad</p>
          <h1 className="mt-5 text-[2.5rem] font-medium leading-[1.04] text-cream-50 sm:text-[3.4rem] lg:text-[4rem]">
            {home.heroTitle}
          </h1>
          <p className="mt-6 max-w-lg text-lg text-cream-200/90">{home.heroIntro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact#inquiry" variant="onDark" size="lg">
              Get a quotation <Arrow />
            </ButtonLink>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("outlineLight", "lg")}>
                Chat on WhatsApp
              </a>
            )}
          </div>
        </div>
      </Container>
      <PlyEdge plies={7} tone="oak" className="relative z-10 block h-2.5 w-full" />
    </section>
  );
}

/**
 * PLACEHOLDER STILL: a drawn texture of stacked sheet edges, not a photograph.
 * Replace both files in public/images with a still from the film (docs/hero-video.md).
 */
function HeroPoster() {
  const common = { alt: "", sizes: "100vw", loading: "eager" as const, fetchPriority: "high" as const };
  const { props: desktop } = getImageProps({ ...common, src: "/images/hero-poster.webp", width: 1920, height: 1080 });
  const { props: mobile } = getImageProps({
    ...common,
    src: "/images/hero-poster-mobile.webp",
    width: 720,
    height: 1280,
  });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
      <img {...mobile} alt="" className="absolute inset-0 h-full w-full object-cover" />
    </picture>
  );
}
