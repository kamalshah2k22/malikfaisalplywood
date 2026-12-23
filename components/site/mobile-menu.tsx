"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { NavLinks, NavLinksStatic, type NavCategory } from "./nav-links";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { buttonClass } from "@/components/ui/primitives";

export function MobileMenu({ whatsapp, categories }: { whatsapp: string | null; categories: NavCategory[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    // The page behind the menu is covered, so keep keyboard and screen reader focus inside it.
    const behind = document.querySelectorAll<HTMLElement>("main, footer, aside");
    behind.forEach((el) => (el.inert = true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = rootRef.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 flex h-11 w-11 items-center justify-center text-cream-50"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span aria-hidden="true" className="relative block h-3.5 w-6">
          <span
            className={`absolute left-0 top-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`}
          />
          <span
            className={`absolute left-0 top-[6px] h-[1.5px] w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`absolute left-0 top-3 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
          />
        </span>
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-walnut-950 px-6 pb-10 pt-32"
      >
        <nav aria-label="Mobile">
          <Suspense fallback={<NavLinksStatic variant="mobile" categories={categories} />}>
            <NavLinks variant="mobile" categories={categories} onNavigate={() => setOpen(false)} />
          </Suspense>
        </nav>
        <div className="mt-10 flex flex-col gap-3">
          <Link href="/contact#inquiry" onClick={() => setOpen(false)} className={buttonClass("onDark", "lg")}>
            Get a quotation
          </Link>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={buttonClass("outlineLight", "lg")}>
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
