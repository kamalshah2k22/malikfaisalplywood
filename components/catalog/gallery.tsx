"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { ProductMedia } from "./product-media";
import { cx } from "@/components/ui/primitives";

/** Our own illustrations are named by view, e.g. block-board-edge.webp. */
function viewName(src: string, index: number) {
  if (src.startsWith("/images/")) {
    if (src.includes("-edge.")) return "Edge";
    if (src.includes("-surface.")) return "Surface";
    if (src.includes("-sheets.")) return "Full sheets";
  }
  return index === 0 ? "Main view" : `View ${index + 1}`;
}

const round =
  "grid h-11 w-11 place-items-center rounded-full bg-walnut-950/75 text-cream-50 transition-colors hover:bg-walnut-950 focus-visible:outline-honey-400";

/** Product pictures: swipe or use the arrows, and click for the full-screen view. Falls back to a labelled texture. */
export function Gallery({ images, alt, toneKey }: { images: string[]; alt: string; toneKey: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  if (images.length === 0) {
    return <ProductMedia alt={alt} toneKey={toneKey} seed={6} priority className="aspect-[4/3] rounded-xs" />;
  }

  const many = images.length > 1;
  const wrap = (i: number) => (i + images.length) % images.length;
  const altFor = (i: number) => (many ? `${alt}, ${viewName(images[i], i).toLowerCase()}` : alt);

  function slideTo(i: number, behavior: ScrollBehavior = "auto") {
    const el = track.current;
    el?.scrollTo({ left: wrap(i) * el.clientWidth, behavior });
  }

  function onScroll() {
    const el = track.current;
    if (!el || open) return;
    setActive(Math.min(images.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
  }

  function openView() {
    setOpen(true);
    dialog.current?.showModal();
  }

  return (
    <div role="group" aria-label={`Pictures of ${alt}`}>
      <div className="relative overflow-hidden rounded-sm bg-cream-200">
        <div
          ref={track}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={openView}
              tabIndex={i === active ? 0 : -1}
              aria-hidden={i === active ? undefined : true}
              aria-label={`${altFor(i)}. Open full screen`}
              className="group relative aspect-[4/3] w-full shrink-0 cursor-zoom-in snap-center overflow-hidden focus-visible:-outline-offset-4"
            >
              <Image
                src={src}
                alt=""
                fill
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>

        <span className="pointer-events-none absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-walnut-950/75 text-cream-50">
          <Expand aria-hidden="true" className="h-[1.1rem] w-[1.1rem]" />
        </span>
        {many && (
          <>
            <button
              type="button"
              aria-label="Previous picture"
              onClick={() => slideTo(active - 1)}
              className={cx(round, "absolute left-3 top-1/2 -translate-y-1/2")}
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next picture"
              onClick={() => slideTo(active + 1)}
              className={cx(round, "absolute right-3 top-1/2 -translate-y-1/2")}
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
            <span className="pointer-events-none absolute bottom-3 right-3 rounded-xs bg-walnut-950/80 px-2.5 py-1 text-xs font-medium tabular-nums text-cream-100">
              <span className="sr-only">Picture </span>
              {active + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {many && (
        <ul className="mt-3 grid grid-cols-4 gap-2.5 sm:gap-3">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => slideTo(i)}
                aria-current={i === active ? "true" : undefined}
                className="group block w-full text-left"
              >
                <span
                  className={cx(
                    "relative block aspect-[4/3] overflow-hidden rounded-xs border-2 transition-colors",
                    i === active ? "border-honey-600" : "border-transparent group-hover:border-sand-400",
                  )}
                >
                  <Image src={src} alt="" fill sizes="180px" className="object-cover" />
                </span>
                <span
                  className={cx(
                    "mt-1.5 block text-sm leading-tight",
                    i === active ? "font-semibold text-walnut-900" : "text-muted",
                  )}
                >
                  {viewName(src, i)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        aria-label={`${alt}, full-screen pictures`}
        onClose={() => {
          setOpen(false);
          slideTo(active, "instant");
        }}
        onKeyDown={(e) => {
          if (!many) return;
          if (e.key === "ArrowRight") setActive(wrap(active + 1));
          if (e.key === "ArrowLeft") setActive(wrap(active - 1));
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-walnut-950 text-cream-100 backdrop:bg-walnut-950"
      >
        {open && (
          <div className="flex h-full flex-col pb-4">
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <p className="min-w-0">
                <span className="block truncate font-serif text-lg text-cream-50">{alt}</span>
                <span aria-live="polite" className="block text-sm text-cream-200/80">
                  {viewName(images[active], active)}
                  {many && ` (${active + 1} of ${images.length})`}
                </span>
              </p>
              <button
                type="button"
                autoFocus
                aria-label="Close full screen"
                onClick={() => dialog.current?.close()}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cream-50/30 text-cream-50 transition-colors hover:border-honey-400 hover:text-honey-400"
              >
                <X aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>
            <div
              className="relative min-h-0 flex-1"
              onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
              onTouchStart={(e) => (touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null)}
              onTouchEnd={(e) => {
                if (touchX.current === null || !many) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 50) setActive(wrap(active + (dx < 0 ? 1 : -1)));
              }}
            >
              <Image
                key={images[active]}
                src={images[active]}
                alt={altFor(active)}
                fill
                sizes="100vw"
                className="pointer-events-none object-contain"
              />
              {many && (
                <>
                  <button
                    type="button"
                    aria-label="Previous picture"
                    onClick={() => setActive(wrap(active - 1))}
                    className={cx(round, "absolute left-3 top-1/2 -translate-y-1/2 sm:left-6 sm:h-14 sm:w-14")}
                  >
                    <ChevronLeft aria-hidden="true" className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next picture"
                    onClick={() => setActive(wrap(active + 1))}
                    className={cx(round, "absolute right-3 top-1/2 -translate-y-1/2 sm:right-6 sm:h-14 sm:w-14")}
                  >
                    <ChevronRight aria-hidden="true" className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
