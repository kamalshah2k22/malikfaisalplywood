import Link from "next/link";
import { getImageProps } from "next/image";
import { Armchair, Building2, CookingPot, Spline, type LucideIcon } from "lucide-react";
import { home } from "@/lib/content";
import { whatsappHref } from "@/lib/site";
import { Arrow, ButtonLink, Container, buttonClass } from "@/components/ui/primitives";
import { PlyEdge } from "@/components/ui/grain";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { HeroVideo } from "./hero-video";

const linkIcons: Record<string, LucideIcon> = {
  furniture: Armchair,
  kitchen: CookingPot,
  concrete: Building2,
  curved: Spline,
};

/** Full-width hero. Text sits on a dark layer so it stays readable over any frame of the film. */
export function Hero() {
  const wa = whatsappHref("Hello, I found you on your website. I would like a quotation.");
  return (
    <section className="relative isolate overflow-hidden bg-walnut-950 text-cream-100">
      <HeroPoster />
      <HeroVideo />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-walnut-950 from-50% via-walnut-950/80 via-58% to-transparent to-72% max-md:[@media(max-height:680px)]:from-59% max-md:[@media(max-height:680px)]:via-67% max-md:[@media(max-height:680px)]:to-80% side:bg-linear-to-r side:from-30% side:via-walnut-950/85 side:via-55% side:to-85% side:xl:from-20% side:xl:via-walnut-950/80 side:xl:via-42% side:xl:to-66%"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-walnut-950/80 to-transparent"
      />
      <Container className="relative z-10 flex min-h-[calc(100svh-2.5rem)] items-end pb-24 pt-[calc(38svh+2rem)] max-md:[@media(max-height:680px)]:pt-[calc(28svh+2rem)] tablet:min-h-0 tablet:pt-[52vw] side:min-h-[min(calc(100svh-3.625rem),62rem)] side:items-center side:pb-10 side:pt-[6.5rem] side:lg:pb-32">
        <div className="max-w-[42rem] min-[112rem]:max-w-[52rem]">
          <p className="rise mb-4 hidden text-xs font-semibold uppercase tracking-[0.16em] text-honey-400 side:block">
            Plywood and hardware store, Islamabad
          </p>
          <h1 className="rise text-[clamp(2.2rem,10.2vw,2.8rem)] max-md:[@media(max-height:680px)]:text-[2.1rem] font-medium leading-[1.05] text-cream-50 sm:text-[3.4rem] sm:[@media(max-height:500px)]:text-[2.4rem] xl:text-[4.25rem] min-[112rem]:text-[5.4rem]">
            <span className="sm:block">{home.heroTitle.start}</span>{" "}
            <span className="text-honey-400 sm:block">{home.heroTitle.accent}</span>{" "}
            <span className="sm:block">{home.heroTitle.end}</span>
          </h1>
          <p className="rise rise-2 mt-5 max-w-md text-honey-200 md:mt-6 md:text-lg min-[112rem]:max-w-xl min-[112rem]:text-xl">{home.heroIntro}</p>
          <div className="rise rise-3 mt-7 flex flex-wrap gap-3 md:mt-8">
            <ButtonLink
              href="/contact#inquiry"
              variant="onDark"
              size="lg"
              className="max-md:h-12 max-md:grow max-md:px-3 max-md:text-[0.95rem]"
            >
              Get a quotation <Arrow className="max-md:hidden" />
            </ButtonLink>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass(
                  "outlineLight",
                  "lg",
                  "max-md:h-12 max-md:grow max-md:px-3 max-md:text-[0.95rem]",
                )}
              >
                <WhatsAppIcon className="h-5 w-5 max-md:hidden" /> Chat on WhatsApp
              </a>
            )}
          </div>
        </div>
      </Container>
      <nav
        aria-label="Popular uses"
        className="absolute inset-x-0 bottom-2.5 z-10 hidden border-t border-honey-500/25 bg-walnut-950/85 side:lg:block"
      >
        <Container>
          <ul className="rise rise-3 grid grid-cols-4 divide-x divide-honey-500/20">
            {home.heroLinks.map((l) => {
              const Icon = linkIcons[l.icon];
              return (
                <li key={l.href}>
                  <Link href={l.href} className="group flex items-center gap-4 px-5 py-5 [li:first-child>&]:pl-0! xl:px-7">
                    <Icon aria-hidden="true" strokeWidth={1.4} className="h-8 w-8 shrink-0 text-honey-400" />
                    <span className="min-w-0 leading-tight">
                      <span className="block font-semibold text-cream-50">{l.label}</span>
                      <span className="mt-1 block text-sm text-cream-200/80">{l.note}</span>
                    </span>
                    <Arrow className="ml-auto shrink-0 text-honey-400 transition-transform duration-200 group-hover:translate-x-1 max-xl:hidden" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </nav>
      <PlyEdge plies={7} tone="oak" className="ply-draw relative z-10 block h-2.5 w-full" />
    </section>
  );
}

/**
 * Still from the end of the interim 3D film (a plywood model house, not a real project).
 * Replace both files in public/images together with the film (docs/hero-video.md).
 */
function HeroPoster() {
  const common = { alt: "", sizes: "100vw", loading: "eager" as const, fetchPriority: "high" as const };
  const { props: desktop } = getImageProps({ ...common, src: "/images/hero-house.webp", width: 1920, height: 1080 });
  const { props: mobile } = getImageProps({
    ...common,
    src: "/images/hero-house-mobile.webp",
    width: 720,
    height: 1280,
  });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
      <img
        {...mobile}
        alt=""
        className="absolute inset-0 h-full w-full object-cover max-md:h-[64svh] max-md:object-top tablet:h-[56.25vw] side:max-xl:object-[25%_50%] side:xl:translate-x-[4%]"
      />
    </picture>
  );
}
