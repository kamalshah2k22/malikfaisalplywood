import Link from "next/link";
import type { CategoryWithProducts } from "@/lib/types";
import { Arrow, ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { GrainTexture, toneFor } from "@/components/ui/grain";

/**
 * Product range as a numbered index — reads like a catalogue contents page
 * rather than another card grid, with a grain swatch per category.
 */
export function CategoryIndex({ categories }: { categories: CategoryWithProducts[] }) {
  return (
    <section aria-labelledby="range-title" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Product range"
            title={<span id="range-title">What we make and supply</span>}
            intro="Pick a category to see what it is used for and ask for current sizes and prices."
          />
          <ButtonLink href="/products" variant="ghost">
            All products <Arrow />
          </ButtonLink>
        </div>

        <ol className="mt-12 border-t-2 border-walnut-800">
          {categories.map((c, i) => (
            <li key={c.id} className="border-b border-cream-300">
              <Link
                href={`/products/${c.slug}`}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 gap-y-2 py-6 sm:grid-cols-[3.5rem_6rem_1fr_auto] sm:gap-x-8"
              >
                <span className="font-serif text-lg text-honey-700 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative hidden h-16 overflow-hidden rounded-xs sm:block">
                  <GrainTexture
                    tone={toneFor(c.slug)}
                    seed={i + 2}
                    className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out-soft group-hover:scale-110"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-2xl text-walnut-900 transition-colors group-hover:text-honey-700 sm:text-[1.75rem]">
                    {c.name}
                  </span>
                  {c.description && (
                    <span className="mt-1 line-clamp-2 block max-w-2xl text-[0.95rem] text-muted">
                      {c.description}
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-3 text-sm text-muted">
                  {c.products.length > 0 && (
                    <span className="hidden md:inline">
                      {c.products.length} {c.products.length === 1 ? "product" : "products"}
                    </span>
                  )}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-300 text-walnut-800 transition-colors group-hover:border-honey-600 group-hover:bg-honey-500 group-hover:text-walnut-950">
                    <Arrow />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
