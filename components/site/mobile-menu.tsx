"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { NavLinks, NavLinksStatic } from "./nav-links";
import { buttonClass } from "@/components/ui/primitives";

export function MobileMenu({ whatsapp }: { whatsapp: string | null }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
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
        className="fixed inset-0 z-40 overflow-y-auto bg-walnut-950 px-6 pb-10 pt-24"
      >
        <nav aria-label="Mobile">
          <Suspense fallback={<NavLinksStatic variant="mobile" />}>
            <NavLinks variant="mobile" onNavigate={() => setOpen(false)} />
          </Suspense>
        </nav>
        <div className="mt-10 flex flex-col gap-3">
          <Link href="/contact#inquiry" onClick={() => setOpen(false)} className={buttonClass("onDark", "lg")}>
            Send an inquiry
          </Link>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={buttonClass("outlineLight", "lg")}>
              Chat on WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
