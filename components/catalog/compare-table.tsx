import Link from "next/link";
import type { CategoryWithProducts } from "@/lib/types";
import { productHref, withCategory } from "@/lib/catalog";
import { Container, SectionHeading } from "@/components/ui/primitives";

const columns = ["Common thickness", "Moisture"];

/** Side by side view of the boards that have both details filled in. */
export function CompareTable({ categories }: { categories: CategoryWithProducts[] }) {
  const rows = withCategory(categories).flatMap((p) => {
    const values = columns.map((label) => p.specifications.find((s) => s.label === label)?.value);
    return values.every(Boolean) ? [{ product: p, values }] : [];
  });
  if (rows.length < 3) return null;

  return (
    <section aria-labelledby="compare-title" className="border-t border-cream-300 bg-cream-50 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Side by side"
          title={<span id="compare-title">Compare the boards</span>}
          intro="These are common market sizes. We will confirm the right board and our stock with you."
        />
        <table className="mt-10 w-full border-collapse text-left">
          <caption className="sr-only">Boards compared by common thickness and moisture</caption>
          <thead className="max-md:sr-only">
            <tr className="border-b-2 border-walnut-800 text-walnut-800">
              <th scope="col" className="py-3 pr-6 font-semibold">
                Board
              </th>
              {columns.map((c) => (
                <th key={c} scope="col" className="py-3 pr-6 font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ product: p, values }) => (
              <tr key={p.id} className="border-b border-cream-300 max-md:block max-md:py-4">
                <th scope="row" className="font-semibold max-md:block md:py-2.5 md:pr-6">
                  <Link
                    href={productHref(p.category.slug, p.slug)}
                    className="inline-block py-1 text-walnut-800 underline decoration-honey-500 underline-offset-4 hover:decoration-2"
                  >
                    {p.name}
                  </Link>
                </th>
                {values.map((v, i) => (
                  <td key={columns[i]} className="text-muted max-md:mt-1 max-md:block md:py-2.5 md:pr-6">
                    <span className="font-semibold text-walnut-800 md:hidden">{columns[i]}: </span>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Container>
    </section>
  );
}
