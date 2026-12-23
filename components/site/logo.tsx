import Link from "next/link";
import { site } from "@/lib/site";

/**
 * TEMPORARY wordmark. The real logo has not been supplied yet — replace this
 * component's contents with the owner's logo file once confirmed.
 */
export function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name}, home`}>
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 grid-rows-5 overflow-hidden rounded-xs">
        <span className="bg-honey-400" />
        <span className="bg-honey-600" />
        <span className="bg-honey-400" />
        <span className="bg-honey-600" />
        <span className="bg-honey-400" />
      </span>
      <span className="leading-none">
        <span className={`block font-serif text-[1.2rem] font-semibold tracking-tight ${light ? "text-cream-50" : "text-walnut-900"}`}>
          Malik Faisal
        </span>{" "}
        <span
          className={`mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.16em] ${light ? "text-honey-400" : "text-honey-700"}`}
        >
          Plywood &amp; Hardware
        </span>
      </span>
    </Link>
  );
}
