import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/catalog";
import { ProductCard } from "@/components/catalog/product-card";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/ui/reveal";
import { Arrow, Container } from "@/components/ui/primitives";
import { CompareTable } from "@/components/catalog/compare-table";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Plywood, Boards and Veneers",
  description:
    "Commercial, shuttering, marine and flexible plywood, block board, particle board and veneers in Islamabad. Ask for current sizes, grades and prices.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const { categories } = await getCatalog();

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/products", label: "Products" }]}
        title="Our Plywood And Boards"
        accent="Plywood And Boards"
        intro="See where each board is used and choose the right one. Then ask us for today's sizes and prices."
        points={["For homes and offices", "For kitchens and bathrooms", "For construction"]}
        image="/images/banner-boards.webp"
      />

      <Container className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-12 lg:py-20">
        {/* Category index — sticky on desktop, horizontal scroller on mobile */}
        <nav aria-label="Product categories" className="lg:sticky lg:top-8 lg:self-start">
          <p className="eyebrow">Categories</p>
          <ul className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:block lg:space-y-0.5 lg:overflow-visible lg:px-0">
            {categories.map((c) => (
              <li key={c.id} className="shrink-0">
                <a
                  href={`#${c.slug}`}
                  className="flex items-center justify-between gap-3 whitespace-nowrap rounded-xs border border-cream-300 px-3 py-2 text-[0.95rem] text-walnut-800 transition-colors hover:border-sand-400 hover:bg-cream-50 lg:whitespace-normal lg:border-transparent lg:px-3"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-20">
          {categories.length === 0 && (
            <p className="text-muted">Products are being added. Please contact us for the current range.</p>
          )}
          {categories.map((c, ci) => (
            <section key={c.id} id={c.slug} aria-labelledby={`${c.slug}-title`} className="scroll-mt-8">
              <div className="flex flex-col gap-3 border-t-2 border-walnut-800 pt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                <div className="max-w-xl">
                  <h2 id={`${c.slug}-title`} className="text-[1.9rem] font-medium">
                    {c.name}
                  </h2>
                  {c.description && <p className="mt-2 text-muted">{c.description}</p>}
                </div>
                <Link
                  href={`/products/${c.slug}`}
                  className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-honey-700"
                >
                  <span className="border-b border-honey-700">
                    Uses and care<span className="sr-only"> for {c.name}</span>
                  </span>
                  <Arrow className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              {c.products.length > 0 ? (
                <div className="mt-7 grid gap-6 sm:grid-cols-2">
                  {c.products.map((p, i) => (
                    <Reveal key={p.id} delay={(i % 2) * 90} className="flex">
                      <ProductCard product={p} category={c} seed={ci * 3 + i + 1} className="w-full" />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <p className="mt-6 border border-dashed border-sand-400 px-5 py-6 text-muted">
                  Ask for current availability.{" "}
                  <Link
                    href={`/contact?product=${encodeURIComponent(c.name)}#inquiry`}
                    className="font-semibold text-honey-700 underline underline-offset-4"
                  >
                    Get a quotation for {c.name.toLowerCase()}
                  </Link>
                </p>
              )}
            </section>
          ))}
        </div>
      </Container>

      <CompareTable categories={categories} />
      <CtaBand showSteps={false} />
    </>
  );
}
