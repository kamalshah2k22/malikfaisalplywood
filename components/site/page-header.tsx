import type { ReactNode } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/primitives";
import { PlyEdge } from "@/components/ui/grain";

/** Dark banner at the top of inner pages. The transparent site header sits on top of it. */
export function PageHeader({
  crumbs,
  title,
  accent,
  intro,
  points = [],
  image,
  fallback,
}: {
  crumbs: Crumb[];
  title: string;
  /** Closing words of the title, shown in gold. */
  accent?: string;
  intro?: ReactNode;
  /** Two or three short facts under the intro. */
  points?: string[];
  image?: string;
  /** Shown when there is no image. */
  fallback?: ReactNode;
}) {
  const plain = accent && title.endsWith(accent) ? title.slice(0, -accent.length) : title;
  return (
    <header className="relative isolate overflow-hidden bg-walnut-950">
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="settle object-cover object-[70%_50%]"
        />
      ) : (
        fallback
      )}
      <div className="absolute inset-0 bg-linear-to-r from-walnut-950 from-10% via-walnut-950/75 via-50% to-transparent max-lg:via-walnut-950/80 max-lg:to-walnut-950/60" />
      <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-walnut-950/80 to-transparent" />
      <Container className="relative pb-14 pt-28 sm:pb-20 sm:pt-36 lg:pb-24">
        <Breadcrumbs light items={crumbs} />
        <h1 className="rise mt-7 max-w-3xl text-[clamp(2.3rem,10vw,2.8rem)] font-medium leading-[1.06] text-cream-50 sm:mt-9 sm:text-[3.6rem] lg:text-[4.1rem]">
          {plain}
          {plain !== title && <span className="text-honey-400">{accent}</span>}
        </h1>
        {intro && <p className="rise rise-2 mt-5 max-w-xl text-lg text-honey-200">{intro}</p>}
        {points.length > 0 && (
          <ul className="rise rise-3 mt-7 flex max-w-2xl flex-wrap gap-2.5">
            {points.map((p) => (
              <li
                key={p}
                className="flex items-center gap-2 rounded-full border border-honey-500/40 bg-walnut-950/70 px-3.5 py-1.5 text-[0.95rem] font-medium text-cream-50"
              >
                <Check aria-hidden="true" strokeWidth={2.5} className="h-4 w-4 shrink-0 text-honey-400" />
                {p}
              </li>
            ))}
          </ul>
        )}
      </Container>
      <PlyEdge plies={7} tone="oak" className="ply-draw relative block h-2.5 w-full" />
    </header>
  );
}
