import type { Metadata } from "next";
import { getCatalog, getFeaturedProducts } from "@/lib/catalog";
import { Hero } from "@/components/home/hero";
import { BuildHelper } from "@/components/home/build-helper";
import { Faqs } from "@/components/home/faqs";
import { CategoryIndex } from "@/components/home/category-index";
import { GradeGuide } from "@/components/home/grade-guide";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { CtaBand } from "@/components/home/cta-band";
import { Testimonials } from "@/components/site/testimonials";
import { Reveal } from "@/components/ui/reveal";
import { ProductCard } from "@/components/catalog/product-card";
import { Arrow, ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [{ categories }, featured] = await Promise.all([getCatalog(), getFeaturedProducts(4)]);

  return (
    <>
      <Hero />
      <BuildHelper categories={categories.map(({ slug, name }) => ({ slug, name }))} />
      <CategoryIndex categories={categories} />

      {featured.length > 0 && (
        <section aria-labelledby="featured-title" className="border-t border-cream-300 py-20 sm:py-28">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Popular boards"
                title={<span id="featured-title">Boards for everyday work</span>}
              />
              <ButtonLink href="/products" variant="ghost">
                See all products <Arrow />
              </ButtonLink>
            </div>
            <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p, i) => (
                <Reveal key={p.id} delay={i * 90}>
                  <ProductCard product={p} category={p.category} variant="feature" seed={i + 4} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <GradeGuide />
      <WhyChooseUs />
      <Testimonials />
      <Faqs />
      <CtaBand />
    </>
  );
}
