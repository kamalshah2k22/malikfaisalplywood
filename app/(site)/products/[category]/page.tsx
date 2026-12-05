import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog, getCategory, productHref } from "@/lib/catalog";
import { ProductMedia } from "@/components/catalog/product-media";
import { SpecTable } from "@/components/catalog/spec-table";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Arrow, ButtonLink, Container } from "@/components/ui/primitives";
import { GrainTexture, toneFor } from "@/components/ui/grain";
import { PreviewNotice } from "@/components/ui/preview-notice";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBand } from "@/components/home/cta-band";
import { absoluteUrl } from "@/lib/site";

const EMPTY = "__none__";

export async function generateStaticParams() {
  const { categories } = await getCatalog();
  // Cache Components needs at least one param to validate the route at build time.
  return categories.length ? categories.map((c) => ({ category: c.slug })) : [{ category: EMPTY }];
}

export async function generateMetadata({ params }: PageProps<"/products/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const { category } = await getCategory(slug);
  if (!category) return {};
  return {
    title: category.name,
    description:
      category.description ??
      `${category.name} from Malik Faisal Plywood — specifications, finishes and applications.`,
    alternates: { canonical: `/products/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const { category: slug } = await params;
  const { category, categories, isPlaceholder } = await getCategory(slug);
  if (!category) notFound();

  const others = categories.filter((c) => c.id !== category.id);

  return (
    <>
      <PreviewNotice show={isPlaceholder} />
      <header className="relative overflow-hidden bg-walnut-900">
        <GrainTexture tone={toneFor(category.slug)} seed={4} className="absolute inset-0 h-full w-full opacity-70" />
        <div className="absolute inset-0 bg-linear-to-t from-walnut-950/90 via-walnut-950/60 to-walnut-950/30" />
        <Container className="relative py-14 sm:py-20">
          <Breadcrumbs
            light
            items={[
              { href: "/products", label: "Products" },
              { href: `/products/${category.slug}`, label: category.name },
            ]}
          />
          <h1 className="mt-10 max-w-3xl text-[2.6rem] font-medium text-cream-50 sm:text-[3.6rem]">
            {category.name}
          </h1>
          {category.description && (
            <p className="mt-5 max-w-2xl text-lg text-cream-100/85">{category.description}</p>
          )}
          <p className="mt-6 text-sm text-cream-200/60">
            {category.products.length} {category.products.length === 1 ? "product" : "products"} listed
          </p>
        </Container>
      </header>

      <Container className="py-14 sm:py-20">
        {category.products.length === 0 ? (
          <div className="max-w-2xl border border-dashed border-sand-400 p-8">
            <h2 className="text-2xl font-medium">Listings coming soon</h2>
            <p className="mt-3 text-muted">
              Detailed listings for {category.name.toLowerCase()} are being prepared. Send us your requirement and
              we&apos;ll confirm what&apos;s available.
            </p>
            <ButtonLink href="/contact#inquiry" className="mt-6">
              Ask about {category.name.toLowerCase()} <Arrow />
            </ButtonLink>
          </div>
        ) : (
          <ul className="space-y-8">
            {category.products.map((p, i) => (
              <li key={p.id}>
                <article className="group grid overflow-hidden border border-cream-300 bg-cream-50 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                  <Link href={productHref(category.slug, p.slug)} tabIndex={-1} aria-hidden="true">
                    <ProductMedia
                      src={p.images[0]}
                      alt=""
                      toneKey={category.slug}
                      seed={i + 3}
                      className="aspect-[4/3] h-full md:aspect-auto md:min-h-72"
                      sizes="(min-width: 768px) 40vw, 100vw"
                    />
                  </Link>
                  <div className="flex flex-col p-6 sm:p-8">
                    <h2 className="text-[1.7rem] font-medium">
                      <Link href={productHref(category.slug, p.slug)} className="hover:text-honey-700">
                        {p.name}
                      </Link>
                    </h2>
                    {p.summary && <p className="mt-2 text-muted">{p.summary}</p>}
                    <div className="mt-5">
                      <SpecTable rows={p.specifications.slice(0, 4)} caption={`${p.name} key specifications`} />
                    </div>
                    <div className="mt-auto flex flex-wrap gap-3 pt-6">
                      <ButtonLink href={productHref(category.slug, p.slug)} size="md">
                        Full specifications <Arrow />
                      </ButtonLink>
                      <ButtonLink
                        href={`/contact?product=${encodeURIComponent(p.name)}#inquiry`}
                        variant="ghost"
                        size="md"
                      >
                        Ask for a quote
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}

        {others.length > 0 && (
          <nav aria-labelledby="other-cats" className="mt-20 border-t border-cream-300 pt-10">
            <h2 id="other-cats" className="eyebrow">
              Other categories
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {others.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/products/${c.slug}`}
                    className="inline-block rounded-xs border border-cream-300 px-4 py-2 text-walnut-800 transition-colors hover:border-walnut-800"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>

      <CtaBand showSteps={false} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: category.name,
          url: absoluteUrl(`/products/${category.slug}`),
          ...(category.description ? { description: category.description } : {}),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: category.products.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(productHref(category.slug, p.slug)),
              name: p.name,
            })),
          },
        }}
      />
    </>
  );
}
