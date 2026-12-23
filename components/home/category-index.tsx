import Image from "next/image";
import Link from "next/link";
import type { CategoryWithProducts } from "@/lib/types";
import { categoryImages } from "@/lib/content";
import { Arrow, ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { GrainTexture, toneFor } from "@/components/ui/grain";

/** Product range as walnut cards. The picture fades into the card. */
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

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const image = categoryImages[c.slug];
            return (
              <Reveal
                as="li"
                key={c.id}
                delay={(i % 3) * 90}
                className="group relative flex flex-col overflow-hidden rounded-xs bg-walnut-800"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {image ? (
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
                    />
                  ) : (
                    <GrainTexture tone={toneFor(c.slug)} seed={i + 2} className="absolute inset-0 h-full w-full" />
                  )}
                  <div className="absolute inset-x-0 -bottom-px h-2/5 bg-linear-to-t from-walnut-800 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col px-6 pb-7 pt-3">
                  <h3 className="text-[1.6rem] font-medium text-cream-50">
                    <Link
                      href={`/products/${c.slug}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-honey-400"
                    >
                      {c.name}
                    </Link>
                  </h3>
                  {c.description && <p className="mt-2 text-honey-200">{c.description}</p>}
                  <span className="mt-auto flex items-center gap-2 pt-5 font-semibold text-honey-400">
                    <span className="border-b border-honey-400 pb-0.5">Sizes and grades</span>
                    <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
