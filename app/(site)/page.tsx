import type { Metadata } from "next";
import { getCatalog, getFeaturedProducts } from "@/lib/catalog";
import { Hero } from "@/components/home/hero";
import { CategoryIndex } from "@/components/home/category-index";
import { GradeGuide } from "@/components/home/grade-guide";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { CtaBand } from "@/components/home/cta-band";
import { Testimonials } from "@/components/site/testimonials";
import { ProductCard } from "@/components/catalog/product-card";
import { Arrow, ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { PreviewNotice } from "@/components/ui/preview-notice";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [{ categories, isPlaceholder }, featured] = await Promise.all([getCatalog(), getFeaturedProducts(4)]);

  return (
    <>
      <PreviewNotice show={isPlaceholder} />
      <Hero />
      <CategoryIndex categories={categories} />

      {featured.length > 0 && (
        <section aria-labelledby="featured-title" className="border-t border-cream-300 py-20 sm:py-28">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Featured" title={<span id="featured-title">Selected products</span>} />
              <ButtonLink href="/products" variant="ghost">
                View full range <Arrow />
              </ButtonLink>
            </div>
            <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p, i) => (
                <ProductCard key={p.id} product={p} category={p.category} variant="feature" seed={i + 4} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <GradeGuide />
      <WhyChooseUs />
      <Testimonials />
      <CtaBand />
    </>
  );
}
