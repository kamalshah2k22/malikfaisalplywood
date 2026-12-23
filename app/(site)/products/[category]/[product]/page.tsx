import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getCatalog, getProduct, productHref } from "@/lib/catalog";
import { Gallery } from "@/components/catalog/gallery";
import { SpecTable } from "@/components/catalog/spec-table";
import { ProductCard } from "@/components/catalog/product-card";
import { CtaBand } from "@/components/home/cta-band";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Arrow, ButtonLink, Container, buttonClass } from "@/components/ui/primitives";
import { PlyEdge } from "@/components/ui/grain";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { JsonLd } from "@/components/ui/json-ld";
import { absoluteUrl, site, whatsappHref } from "@/lib/site";

/**
 * These pages are prerendered in full. Streaming the content behind a placeholder was tested on
 * 23 December 2026 and made first visits slower on phones, so the route waits for its content instead.
 */
export const instant = false;

export async function generateStaticParams() {
  const { categories } = await getCatalog();
  const params = categories.flatMap((c) => c.products.map((p) => ({ category: c.slug, product: p.slug })));
  return params.length ? params : [{ category: "__none__", product: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/products/[category]/[product]">): Promise<Metadata> {
  const { category, product } = await params;
  const data = await getProduct(category, product);
  if (!data) return {};
  const { product: p, category: c } = data;
  const description = p.summary ?? `${p.name}, ${c.name} from ${site.name}. Specifications, finishes and applications.`;
  return {
    title: `${p.name}, ${c.name}`,
    description,
    alternates: { canonical: productHref(c.slug, p.slug) },
    openGraph: { title: p.name, description, images: p.images.length ? p.images.slice(0, 1) : ["/opengraph-image"] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[category]/[product]">) {
  const { category: categorySlug, product: productSlug } = await params;
  const data = await getProduct(categorySlug, productSlug);
  if (!data) notFound();
  const { product: p, category: c, related } = data;

  const inquiryHref = `/contact?product=${encodeURIComponent(p.name)}#inquiry`;
  const wa = whatsappHref(`Hello, I'd like to ask about ${p.name} (${c.name}).`);

  return (
    <>
      <div className="bg-walnut-950 pb-5 pt-24">
        <Container>
          <Breadcrumbs
            light
            items={[
              { href: "/products", label: "Products" },
              { href: `/products/${c.slug}`, label: c.name },
              { href: productHref(c.slug, p.slug), label: p.name },
            ]}
          />
        </Container>
      </div>
      <PlyEdge plies={7} tone="oak" className="ply-draw block h-2.5 w-full" />

      <Container className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:py-14">
        <Gallery images={p.images} alt={p.name} toneKey={c.slug} />

        <div className="lg:pt-2">
          <p className="eyebrow">{c.name}</p>
          <h1 className="mt-4 text-[2.3rem] font-medium sm:text-[3rem]">{p.name}</h1>
          {p.summary && <p className="mt-4 text-lg text-muted">{p.summary}</p>}

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={inquiryHref} size="lg">
              Get a quotation <Arrow />
            </ButtonLink>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass("ghost", "lg")}>
                <WhatsAppIcon /> Ask on WhatsApp
              </a>
            )}
          </div>

          <section aria-labelledby="specs-title" className="mt-12">
            <h2 id="specs-title" className="font-sans text-sm font-semibold text-honey-700">
              Specifications
            </h2>
            <div className="mt-4">
              <SpecTable rows={p.specifications} caption={`${p.name} specifications`} />
            </div>
            {p.is_general && (
              <p className="mt-4 text-sm text-muted">
                These are common market sizes for this type of board. We confirm current stock, sizes and prices in your
                quotation.
              </p>
            )}
          </section>
        </div>
      </Container>

      <section className="border-t border-cream-300 bg-cream-50">
        <Container className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <h2 className="text-2xl font-medium">About this product</h2>
            {p.description ? (
              <div className="prose-wood mt-4 text-muted">
                {p.description.split(/\n{2,}/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-muted">Ask us for details of this product.</p>
            )}
          </div>

          <div>
            <h2 className="text-2xl font-medium">{p.is_general ? "Suitable finishes" : "Finish options"}</h2>
            {p.finish_options.length ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.finish_options.map((f) => (
                  <li key={f} className="rounded-xs border border-cream-300 bg-cream-100 px-3 py-1.5 text-[0.95rem]">
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-muted">Ask for current availability.</p>
            )}
          </div>

          <div>
            <h2 className="text-2xl font-medium">Where it is used</h2>
            {p.applications.length ? (
              <ul className="mt-4 space-y-2.5">
                {p.applications.map((a) => (
                  <li key={a} className="flex gap-3">
                    <Check aria-hidden="true" strokeWidth={2} className="mt-0.5 h-5 w-5 shrink-0 text-honey-600" />
                    {a}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-muted">Tell us the job and we will advise.</p>
            )}
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <Container as="section" className="py-14 lg:py-20">
          <h2 className="text-2xl font-medium">More in {c.name}</h2>
          <div className="mt-6 max-w-3xl border-b border-cream-300">
            {related.map((r, i) => (
              <ProductCard key={r.id} product={r} category={c} variant="compact" seed={i + 7} />
            ))}
          </div>
        </Container>
      )}

      <CtaBand showSteps={false} />

      {/* General board types are not items for sale, so they carry no Product data. */}
      {!p.is_general && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            url: absoluteUrl(productHref(c.slug, p.slug)),
            category: c.name,
            brand: { "@type": "Brand", name: site.name },
            ...(p.summary || p.description ? { description: p.summary ?? p.description } : {}),
            ...(p.images.length ? { image: p.images } : {}),
            ...(p.specifications.length
              ? {
                  additionalProperty: p.specifications.map((s) => ({
                    "@type": "PropertyValue",
                    name: s.label,
                    value: s.value,
                  })),
                }
              : {}),
          }}
        />
      )}
    </>
  );
}
