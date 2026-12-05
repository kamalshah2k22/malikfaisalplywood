import Image from "next/image";
import { GrainTexture, toneFor } from "@/components/ui/grain";
import { cx } from "@/components/ui/primitives";

/**
 * Real product photo when one exists; otherwise a labelled illustrative
 * grain texture. Hover gently zooms so grain/finish detail can be inspected.
 */
export function ProductMedia({
  src,
  alt,
  toneKey,
  seed = 3,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className,
  priority,
  showLabel = true,
}: {
  src?: string | null;
  alt: string;
  toneKey: string;
  seed?: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
  showLabel?: boolean;
}) {
  return (
    <div className={cx("relative overflow-hidden bg-cream-200", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
        />
      ) : (
        <>
          <GrainTexture
            tone={toneFor(toneKey)}
            seed={seed}
            className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]"
          />
          {showLabel && (
            <span className="absolute bottom-2 left-2 rounded-xs bg-walnut-950/70 px-2 py-0.5 text-[0.68rem] font-medium tracking-wide text-cream-100">
              Illustrative texture · photo pending
            </span>
          )}
        </>
      )}
    </div>
  );
}
