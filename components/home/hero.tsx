import { home } from "@/lib/content";
import { Arrow, ButtonLink, Container } from "@/components/ui/primitives";
import { GrainTexture, PlyEdge } from "@/components/ui/grain";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-walnut-900 text-cream-100">
      {/* faint grain wash across the whole band */}
      <GrainTexture tone="walnut" seed={11} className="absolute inset-0 h-full w-full opacity-25 mix-blend-multiply" />

      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-28">
        <div className="animate-rise">
          <p className="eyebrow eyebrow-light">Plywood manufacturer &amp; supplier</p>
          <h1 className="mt-6 text-[2.6rem] font-medium leading-[1.04] text-cream-50 sm:text-[3.6rem] lg:text-[4.1rem]">
            {home.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-cream-200/80">{home.heroIntro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/products" variant="onDark" size="lg">
              Browse products <Arrow />
            </ButtonLink>
            <ButtonLink href="/contact#inquiry" variant="outlineLight" size="lg">
              Send an inquiry
            </ButtonLink>
          </div>
        </div>

        {/* Stacked sheets: face grain on top, laminated ply edge beneath */}
        <div className="relative mx-auto w-full max-w-[560px] animate-rise [animation-delay:120ms]" aria-hidden="true">
          <div className="relative ml-[8%]">
            <div className="absolute -left-[8%] top-[9%] w-[88%] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
              <GrainTexture tone="teak" seed={5} className="block aspect-[4/3] w-full" />
              <PlyEdge plies={9} tone="teak" className="block h-4 w-full" />
            </div>
            <div className="relative shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)]">
              <GrainTexture tone="birch" seed={2} className="block aspect-[4/3] w-full" />
              <PlyEdge plies={11} tone="birch" className="block h-5 w-full" />
            </div>
          </div>
        </div>
      </Container>
      <p className="relative pb-4 text-center text-[0.7rem] tracking-wide text-cream-200/40">
        Textures are illustrative · product photography pending
      </p>
    </section>
  );
}
