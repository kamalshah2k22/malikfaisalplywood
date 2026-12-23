"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductMedia } from "./product-media";
import { cx } from "@/components/ui/primitives";

/** Product image gallery: large inspectable view + thumbnails. Falls back to a labelled texture. */
export function Gallery({ images, alt, toneKey }: { images: string[]; alt: string; toneKey: string }) {
  const [active, setActive] = useState(0);

  if (images.length === 0) {
    return <ProductMedia alt={alt} toneKey={toneKey} seed={6} priority className="aspect-[4/3] rounded-xs" />;
  }

  return (
    <div>
      <div className="group relative aspect-[4/3] overflow-hidden rounded-xs bg-cream-200">
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={i === 0 ? alt : `${alt}, view ${i + 1}`}
            fill
            priority={i === 0}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={cx(
              "object-cover transition-[opacity,transform] duration-500 ease-out-soft group-hover:scale-[1.03]",
              i === active ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          />
        ))}
        {images[active]?.startsWith("/images/") && (
          <span className="absolute bottom-3 left-3 rounded-xs bg-walnut-950/80 px-2.5 py-1 text-xs font-medium text-cream-100">
            3D illustration, not a product photo
          </span>
        )}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2" aria-label="Product images">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
                aria-pressed={i === active}
                className={cx(
                  "relative block aspect-square w-full overflow-hidden rounded-xs border-2 transition-colors",
                  i === active ? "border-honey-500" : "border-transparent hover:border-sand-400",
                )}
              >
                <Image src={src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
