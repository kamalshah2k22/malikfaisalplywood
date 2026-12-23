import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog, getCategory, productHref } from "@/lib/catalog";
import { ProductMedia } from "@/components/catalog/product-media";
import { SpecTable } from "@/components/catalog/spec-table";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Arrow, ButtonLink, Container, buttonClass } from "@/components/ui/primitives";
import { GrainTexture, toneFor } from "@/components/ui/grain";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBand } from "@/components/home/cta-band";
import { categoryGuides, categoryImages, storageTips } from "@/lib/content";
import { absoluteUrl, whatsappHref } from "@/lib/site";

const EMPTY = "__none__";

/** Shown until real specifications are added for a category; each reads "Ask for current availability". */
const openSpecs = ["Thickness", "Sheet size", "Grade", "Glue type", "Finish"].map((label) => ({ label, value: "" }));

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
      `${category.name} from Malik Faisal Plywood and Hardware Store, Islamabad.`,
    alternates: { canonical: `/products/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const { category: slug } = await params;
  const { category, categories } = await getCategory(slug);
  if (!category) notFound();

  const quoteHref = `/contact?product=${encodeURIComponent(category.name)}#inquiry`;
  const wa = whatsappHref(`Hello, I would like to ask about ${category.name}.`);
  const guide = categoryGuides[category.slug];
  const image = categoryImages[category.slug];
  const others = categories.filter((c) => c.id !== category.id);

  return (
    <>
      <header className="relative overflow-hidden bg-walnut-900">
        {image ? (
          <Image src={image} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover" />
        ) : (
          <GrainTexture tone={toneFor(category.slug)} seed={4} className="absolute inset-0 h-full w-full opacity-70" />
        )}
        <div className="absolute inset-0 bg-linear-to-r from-walnut-950 via-walnut-950/85 via-45% to-walnut-950/10" />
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
        </Container>
      </header>

      <Container className="py-14 sm:py-20">
        {category.products.length === 0 ? (
          <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-2xl font-medium">Sizes and grades</h2>
            <p className="mt-3 text-muted">
              Stock changes, so we confirm the details for each order. Tell us the thickness, size and quantity you
              need.
            </p>
            <div className="mt-6">
              <SpecTable rows={openSpecs} caption={`${category.name} specifications`} />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={quoteHref} size="lg">
                Get a quotation <Arrow />
              </ButtonLink>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("ghost", "lg")}>
                  Ask on WhatsApp
                </a>
              )}
            </div>
          </div>
          {guide && <Guide uses={guide.uses} tips={[...guide.tips, ...storageTips]} />}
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
                        Get a quotation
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
          ...(category.products.length
            ? {
                mainEntity: {
                  "@type": "ItemList",
                  itemListElement: category.products.map((p, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    url: absoluteUrl(productHref(category.slug, p.slug)),
                    name: p.name,
                  })),
                },
              }
            : {}),
        }}
      />
    </>
  );
}

function Guide({ uses, tips }: { uses: string[]; tips: string[] }) {
  return (
    <div className="space-y-10">
      {(
        [
          ["Where it is used", uses],
          ["Care and storage", tips],
        ] as const
      ).map(([title, items]) => (
        <section key={title}>
          <h2 className="text-2xl font-medium">{title}</h2>
          <ul className="mt-4 divide-y divide-cream-300 border-y border-cream-300">
            {items.map((item) => (
              <li key={item} className="py-3">
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
