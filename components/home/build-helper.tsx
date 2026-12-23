"use client";

import { useState } from "react";
import { buildUses } from "@/lib/content";
import { Arrow, ButtonLink, Container, SectionHeading, cx } from "@/components/ui/primitives";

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
    <section aria-labelledby="helper-title" className="border-b border-cream-300 bg-cream-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Find your board"
          title={<span id="helper-title">What are you building?</span>}
          intro="Pick a job and we will suggest where to start."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <fieldset>
            <legend className="sr-only">Type of work</legend>
            <div className="flex flex-wrap gap-2.5">
              {options.map((o) => (
                <label
                  key={o.id}
                  className={cx(
                    "inline-flex min-h-11 cursor-pointer items-center rounded-xs border px-4 font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-honey-600",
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
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div aria-live="polite" className="border border-cream-300 bg-cream-100 p-6 sm:p-8">
            <p className="text-sm text-muted">For {pick.use.toLowerCase()}, start with</p>
            <h3 className="mt-1 text-[1.7rem] font-medium">{pick.category.name}</h3>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-walnut-800">Grade</dt>
                <dd className="mt-1 text-muted">{pick.grade}</dd>
              </div>
              <div>
                <dt className="font-semibold text-walnut-800">Common thickness</dt>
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
            <p className="mt-5 text-sm text-muted">General guidance. We confirm the right board with you before you buy.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
