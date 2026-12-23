import { SpecIcon } from "@/components/ui/spec-icon";
import type { SpecRow } from "@/lib/types";

/** Technical specification sheet, laid out like a printed data sheet. */
export function SpecTable({ rows, caption }: { rows: SpecRow[]; caption?: string }) {
  if (rows.length === 0) {
    return (
      <p className="border border-dashed border-sand-400 px-4 py-6 text-center text-muted">
        Ask us for current thicknesses, sizes and grades.
      </p>
    );
  }
  return (
    <table className="w-full border-collapse text-left text-[0.97rem]">
      {caption && <caption className="sr-only">{caption}</caption>}
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="border-b border-cream-300 first:border-t-2 first:border-t-walnut-800">
            <th scope="row" className="w-[42%] py-3 pr-4 align-top font-semibold text-walnut-800">
              <span className="flex items-start gap-2.5">
                <SpecIcon label={r.label} className="mt-1 h-4 w-4 shrink-0 text-honey-600" />
                {r.label}
              </span>
            </th>
            <td className="py-3 text-walnut-900">
              {r.value || <span className="text-muted">Ask for current availability</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
