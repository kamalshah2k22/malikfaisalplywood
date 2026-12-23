"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Appears once the visitor has scrolled past the first screen. */
export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0 })}
      className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-walnut-800/15 bg-cream-50 text-walnut-900 shadow-[0_6px_20px_-6px_rgba(34,27,20,0.55)] transition-[opacity,transform,visibility,background-color] duration-300 hover:bg-cream-200 ${shown ? "" : "invisible translate-y-3 opacity-0"}`}
    >
      <ArrowUp aria-hidden="true" className="h-6 w-6" />
    </button>
  );
}
