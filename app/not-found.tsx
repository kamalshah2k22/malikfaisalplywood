import Link from "next/link";
import { GrainTexture, PlyEdge } from "@/components/ui/grain";
import { buttonClass } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-24">
      <div className="w-full max-w-lg text-center">
        <div aria-hidden="true" className="mx-auto w-40 overflow-hidden rounded-xs">
          <GrainTexture tone="oak" seed={9} className="block aspect-[4/3] w-full" />
          <PlyEdge plies={7} tone="oak" className="block h-3 w-full" />
        </div>
        <p className="eyebrow mt-10 justify-center">Error 404</p>
        <h1 className="mt-4 text-[2.4rem] font-medium">This page isn&apos;t in stock.</h1>
        <p className="mt-3 text-muted">The page you were looking for has moved or no longer exists.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonClass("primary")}>
            Back to home
          </Link>
          <Link href="/products" className={buttonClass("ghost")}>
            Browse products
          </Link>
        </div>
      </div>
    </main>
  );
}
