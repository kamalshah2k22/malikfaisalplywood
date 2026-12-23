import type { ReactNode } from "react";
import Image from "next/image";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/primitives";
import { PlyEdge } from "@/components/ui/grain";

/** Dark banner at the top of inner pages. The transparent site header sits on top of it. */
export function PageHeader({
  crumbs,
  title,
  intro,
  image,
  fallback,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  /** Shown when there is no image. */
  fallback?: ReactNode;
}) {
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
      <div className="absolute inset-0 bg-linear-to-r from-walnut-950 via-walnut-950/65 via-50% to-transparent max-lg:via-walnut-950/80 max-lg:to-walnut-950/60" />
      <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-walnut-950/80 to-transparent" />
      <Container className="relative pb-14 pt-28 sm:pb-20 sm:pt-36">
        <Breadcrumbs light items={crumbs} />
        <h1 className="rise mt-7 max-w-3xl text-[2.35rem] font-medium text-cream-50 sm:mt-9 sm:text-[3.4rem]">
          {title}
        </h1>
        {intro && <p className="rise rise-2 mt-4 max-w-xl text-lg text-honey-200">{intro}</p>}
      </Container>
      <PlyEdge plies={7} tone="oak" className="ply-draw relative block h-2.5 w-full" />
    </header>
  );
}
