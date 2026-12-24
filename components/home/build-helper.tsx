"use client";

import Image from "next/image";
import { useState } from "react";
import { Bath, Building2, CookingPot, DoorOpen, Shirt, Spline, Trees, type LucideIcon } from "lucide-react";
import { SpecIcon } from "@/components/ui/spec-icon";
import { buildUses, categoryImages } from "@/lib/content";
import { Arrow, ButtonLink, Container, SectionHeading, cx } from "@/components/ui/primitives";

const useIcons: Record<string, LucideIcon> = {
  kitchen: CookingPot,
  bathroom: Bath,
  wardrobe: Shirt,
  doors: DoorOpen,
  formwork: Building2,
  curved: Spline,
  exterior: Trees,
};

function UseIcon({ id }: { id: string }) {
  const Icon = useIcons[id];
  return Icon ? <Icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" /> : null;
}

/** Visitor picks a use; we suggest a board and carry the details into the quotation form. */
export function BuildHelper({ categories }: { categories: { slug: string; name: string }[] }) {
  const options = buildUses.flatMap((u) => {
    const category = categories.find((c) => c.slug === u.category);
    return category ? [{ ...u, category }] : [];
  });
  const [id, setId] = useState<string>(options[0]?.id ?? "");
  const pick = options.find((o) => o.id === id);
  if (!pick) return null;

  const query = new URLSearchParams({ product: pick.category.name, use: pick.use, grade: pick.grade });
  const image = categoryImages[pick.category.slug];

  return (
    <section id="find-your-board" aria-labelledby="helper-title" className="border-b border-cream-300 bg-cream-50 py-20 sm:py-24">
      <Container className="grid gap-10 lg:min-h-[45.5rem] lg:grid-cols-[1.05fr_1fr] lg:gap-14 xl:min-h-[42rem]">
        <div className="flex flex-col">
          <SectionHeading
            eyebrow="Find your board"
            title={<span id="helper-title">What are you building?</span>}
            intro="Choose your work and we will suggest a board."
          />
          <fieldset className="mt-8 flex flex-1 flex-col">
            <legend className="sr-only">Type of work</legend>
            <div className="grid flex-1 auto-rows-fr grid-cols-2 gap-3">
              {options.map((o) => {
                const on = o.id === id;
                return (
                  <label
                    key={o.id}
                    className={cx(
                      "group flex min-h-16 cursor-pointer items-center gap-3 rounded-sm border p-3 font-semibold leading-tight transition-colors last:odd:col-span-2 sm:gap-4 sm:p-4 sm:text-lg has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-honey-600",
                      on
                        ? "border-walnut-800 bg-walnut-800 text-cream-50"
                        : "border-cream-300 bg-cream-100 text-walnut-800 hover:border-walnut-800",
                    )}
                  >
                    <input
                      type="radio"
                      name="build-use"
                      value={o.id}
                      checked={on}
                      onChange={() => setId(o.id)}
                      className="sr-only"
                    />
                    <span
                      className={cx(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xs transition-colors sm:h-12 sm:w-12",
                        on ? "bg-honey-500 text-ink" : "bg-cream-300/70 text-walnut-800 group-hover:bg-honey-400",
                      )}
                    >
                      <UseIcon id={o.id} />
                    </span>
                    {o.label}
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div aria-live="polite" className="flex flex-col overflow-hidden rounded-sm bg-walnut-900 text-cream-100">
          <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-60 lg:flex-1">
            {image && (
              <Image
                key={image}
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 660px, 100vw"
                className="swap object-cover"
              />
            )}
          </div>
          <div key={pick.id} className="swap p-6 sm:p-8">
            <p className="text-sm text-cream-200/85">For {pick.use.toLowerCase()}, we suggest</p>
            <h3 className="mt-1 text-[1.8rem] font-medium text-cream-50">{pick.category.name}</h3>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              {[
                { label: "Grade", text: pick.grade },
                { label: "Common thickness", text: pick.thickness },
              ].map((row) => (
                <div key={row.label}>
                  <dt className="flex items-center gap-2 font-semibold text-cream-50">
                    <SpecIcon label={row.label} className="h-4 w-4 text-honey-400" />
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-cream-200/85">{row.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 border-t border-cream-50/15 pt-5">{pick.note}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={`/contact?${query}#inquiry`}>
                Ask for a price <Arrow />
              </ButtonLink>
              <ButtonLink href={`/products/${pick.category.slug}`} variant="outlineLight">
                About this board
              </ButtonLink>
            </div>
            <p className="mt-5 text-sm text-cream-200/85">
              This is a general guide. We will confirm the right board with you before you buy.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
