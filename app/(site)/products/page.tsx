import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/catalog";
import { ProductCard } from "@/components/catalog/product-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Arrow, Container } from "@/components/ui/primitives";
import { GrainTexture, toneFor } from "@/components/ui/grain";
import { PreviewNotice } from "@/components/ui/preview-notice";
import { CtaBand } from "@/components/home/cta-band";

export const metadata: Metadata = {
  title: "Products — Plywood, Boards & Veneers",
  description:
    "Browse Malik Faisal Plywood's product range by category, with specifications, finishes and applications for each panel.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const { categories, isPlaceholder } = await getCatalog();

  return (
    <>
      <PreviewNotice show={isPlaceholder} />
      <header className="border-b border-cream-300 bg-cream-50">
        <Container className="py-12 sm:py-16">
          <Breadcrumbs items={[{ href: "/products", label: "Products" }]} />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h1 className="text-[2.6rem] font-medium sm:text-[3.4rem]">Product range</h1>
            <p className="text-lg text-muted">
              Every listing shows its specifications, finishes and typical applications. Can&apos;t see the exact
              size or grade you need? Ask — we&apos;ll tell you what&apos;s available.
            </p>
          </div>
        </Container>
      </header>

      <Container className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 lg:py-20">
        {/* Category index — sticky on desktop, horizontal scroller on mobile */}
        <nav aria-label="Product categories" className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Categories</p>
          <ul className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:block lg:space-y-0.5 lg:overflow-visible lg:px-0">
            {categories.map((c) => (
              <li key={c.id} className="shrink-0">
                <a
                  href={`#${c.slug}`}
                  className="flex items-center justify-between gap-3 whitespace-nowrap rounded-xs border border-cream-300 px-3 py-2 text-[0.95rem] text-walnut-800 transition-colors hover:border-sand-400 hover:bg-cream-50 lg:border-transparent lg:px-2"
                >
                  {c.name}
                  <span className="text-xs tabular-nums text-muted">{c.products.length}</span>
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
            <section key={c.id} id={c.slug} aria-labelledby={`${c.slug}-title`} className="scroll-mt-28">
              <div className="relative overflow-hidden rounded-xs">
                <GrainTexture tone={toneFor(c.slug)} seed={ci + 2} className="absolute inset-0 h-full w-full" />
                <div className="absolute inset-0 bg-linear-to-r from-walnut-950/90 via-walnut-950/70 to-walnut-950/50" />
                <div className="relative flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
                  <div className="max-w-xl">
                    <h2 id={`${c.slug}-title`} className="text-[1.9rem] font-medium text-cream-50">
                      {c.name}
                    </h2>
                    {c.description && <p className="mt-2 text-cream-100/85">{c.description}</p>}
                  </div>
                  <Link
                    href={`/products/${c.slug}`}
                    className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-honey-400 hover:text-honey-200"
                  >
                    Category page <Arrow />
                  </Link>
                </div>
              </div>

              {c.products.length > 0 ? (
                <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {c.products.map((p, i) => (
                    <ProductCard key={p.id} product={p} category={c} seed={ci * 3 + i + 1} />
                  ))}
                </div>
              ) : (
                <p className="mt-6 border border-dashed border-sand-400 px-5 py-6 text-muted">
                  Listings for this category are being prepared.{" "}
                  <Link href="/contact#inquiry" className="font-semibold text-honey-700 underline underline-offset-4">
                    Ask us about {c.name.toLowerCase()}
                  </Link>
                  .
                </p>
              )}
            </section>
          ))}
        </div>
      </Container>

      <CtaBand showSteps={false} />
    </>
  );
}
