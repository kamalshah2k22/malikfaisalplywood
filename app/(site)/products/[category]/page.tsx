import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";
import { getCatalog, getCategory, productHref } from "@/lib/catalog";
import { ProductCard } from "@/components/catalog/product-card";
import { SpecTable } from "@/components/catalog/spec-table";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { Arrow, ButtonLink, Container, buttonClass } from "@/components/ui/primitives";
import { GrainTexture, toneFor } from "@/components/ui/grain";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBand } from "@/components/home/cta-band";
import { categoryGuides, categoryImages, storageTips } from "@/lib/content";
import { absoluteUrl, whatsappHref } from "@/lib/site";

const EMPTY = "__none__";

/** Shown until real specifications are added for a category; each reads "Ask for current availability". */
const openSpecs = ["Thickness", "Sheet size", "Grade", "Glue type", "Finish"].map((label) => ({ label, value: "" }));

/**
 * These pages are prerendered in full. Streaming the content behind a placeholder was tested on
 * 23 December 2026 and made first visits slower on phones, so the route waits for its content instead.
 */
export const instant = false;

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
    description: category.description ?? `${category.name} from Malik Faisal Plywood and Hardware Store, Islamabad.`,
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
      <PageHeader
        crumbs={[
          { href: "/products", label: "Products" },
          { href: `/products/${category.slug}`, label: category.name },
        ]}
        title={category.name}
        accent={category.name.includes(" & ") ? category.name.split(" & ").at(-1) : category.name.split(" ").slice(1).join(" ")}
        points={guide?.uses.slice(0, 3)}
        intro={category.description}
        image={image}
        fallback={
          <GrainTexture tone={toneFor(category.slug)} seed={4} className="absolute inset-0 h-full w-full opacity-70" />
        }
      />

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
                    <WhatsAppIcon /> Ask on WhatsApp
                  </a>
                )}
              </div>
            </div>
            {guide && (
              <div className="space-y-10">
                <Guide uses={guide.uses} tips={[...guide.tips, ...storageTips]} />
              </div>
            )}
          </div>
        ) : (
          <>
            <h2 className="text-[2rem] font-medium">Boards you can choose</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:gap-8">
              {category.products.map((p, i) => (
                <Reveal as="li" key={p.id} delay={(i % 2) * 90} className="flex">
                  <ProductCard product={p} category={category} seed={i + 3} className="w-full" />
                </Reveal>
              ))}
            </ul>
            {guide && (
              <div className="mt-16 grid gap-10 sm:mt-20 lg:grid-cols-2 lg:gap-20">
                <Guide uses={guide.uses} tips={[...guide.tips, ...storageTips]} />
              </div>
            )}
          </>
        )}

        {others.length > 0 && (
          <nav aria-labelledby="other-cats" className="mt-20 border-t border-cream-300 pt-10">
            <h2 id="other-cats" className="eyebrow">
              Other types of board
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
    <>
      {(
        [
          ["Where it is used", uses, Check],
          ["Care and storage", tips, ShieldCheck],
        ] as const
      ).map(([title, items, Icon]) => (
        <section key={title}>
          <h2 className="text-2xl font-medium">{title}</h2>
          <ul className="mt-4 divide-y divide-cream-300 border-y border-cream-300">
            {items.map((item) => (
              <li key={item} className="flex gap-3 py-3">
                <Icon aria-hidden="true" strokeWidth={1.75} className="mt-0.5 h-5 w-5 shrink-0 text-honey-600" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
