"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Eases its content in the first time it scrolls into view. Content is visible
 * by default: it is only hidden by script, only when it starts below the
 * screen, and never for visitors who prefer reduced motion.
 */
export function Reveal({
  as = "div",
  delay = 0,
  className,
  children,
}: {
  as?: "div" | "li";
  /** Milliseconds, to stagger items in a row. */
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The observer reports the starting position itself. Measuring each item here would force one layout per item.
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const below = !entry.isIntersecting && entry.boundingClientRect.top > 0;
        if (first && below) {
          first = false;
          el.dataset.reveal = "wait";
          return;
        }
        if (first || entry.isIntersecting) {
          if (el.dataset.reveal) el.dataset.reveal = "in";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.dataset.reveal = "in";
    };
  }, []);

  const Tag = as as "div";
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
