"use client";

import { useState } from "react";
import { Bath, Building2, CookingPot, DoorOpen, Shirt, Spline, Trees, type LucideIcon } from "lucide-react";
import { SpecIcon } from "@/components/ui/spec-icon";
import { buildUses } from "@/lib/content";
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
  return Icon ? <Icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 shrink-0" /> : null;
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

  return (
    <section id="find-your-board" aria-labelledby="helper-title" className="border-b border-cream-300 bg-cream-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Find your board"
          title={<span id="helper-title">What are you building?</span>}
          intro="Choose your work and we will suggest a board."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <fieldset>
            <legend className="sr-only">Type of work</legend>
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
              {options.map((o) => (
                <label
                  key={o.id}
                  className={cx(
                    "inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xs border px-4 leading-tight max-sm:px-3 max-sm:text-[0.95rem] max-sm:last:odd:col-span-2 font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-honey-600",
                    o.id === id
                      ? "border-walnut-800 bg-walnut-800 text-cream-50"
                      : "border-sand-400 text-walnut-800 hover:border-walnut-800",
                  )}
                >
                  <input
                    type="radio"
                    name="build-use"
                    value={o.id}
                    checked={o.id === id}
                    onChange={() => setId(o.id)}
                    className="sr-only"
                  />
                  <UseIcon id={o.id} />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div aria-live="polite" className="border border-cream-300 bg-cream-100 p-6 sm:p-8">
            <div key={pick.id} className="swap">
              <p className="text-sm text-muted">For {pick.use.toLowerCase()}, we suggest</p>
              <h3 className="mt-1 text-[1.7rem] font-medium">{pick.category.name}</h3>
              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="flex items-center gap-2 font-semibold text-walnut-800">
                    <SpecIcon label="Grade" className="h-4 w-4 text-honey-600" />
                    Grade
                  </dt>
                  <dd className="mt-1 text-muted">{pick.grade}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 font-semibold text-walnut-800">
                    <SpecIcon label="Thickness" className="h-4 w-4 text-honey-600" />
                    Common thickness
                  </dt>
                  <dd className="mt-1 text-muted">{pick.thickness}</dd>
                </div>
              </dl>
              <p className="mt-5 border-t border-cream-300 pt-5">{pick.note}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={`/contact?${query}#inquiry`}>
                  Ask for a price <Arrow />
                </ButtonLink>
                <ButtonLink href={`/products/${pick.category.slug}`} variant="ghost">
                  About this board
                </ButtonLink>
              </div>
              <p className="mt-5 text-sm text-muted">
                This is a general guide. We will confirm the right board with you before you buy.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
