"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { nav } from "@/lib/site";
import { cx } from "@/components/ui/primitives";

export type NavCategory = { href: string; label: string };

type Props = {
  variant?: "desktop" | "mobile";
  /** Listed under Products. */
  categories: NavCategory[];
  onNavigate?: () => void;
};

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinksStatic(props: Props) {
  return <Links pathname={null} {...props} />;
}

export function NavLinks(props: Props) {
  return <Links pathname={usePathname()} {...props} />;
}

function Links({ pathname, variant = "desktop", categories, onNavigate }: Props & { pathname: string | null }) {
  if (variant === "mobile") {
    return (
      <ul className="flex flex-col">
        {nav.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href} className="border-b border-cream-50/10">
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cx("block py-4 font-serif text-2xl", active ? "text-honey-400" : "text-cream-100")}
              >
                {item.label}
              </Link>
              {item.href === "/products" && (
                <ul className="-mt-1 grid grid-cols-2 gap-x-4 gap-y-1.5 pb-4">
                  {categories.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        onClick={onNavigate}
                        className="flex min-h-11 items-center text-[0.95rem] leading-snug text-cream-200/80"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="flex items-center gap-8 xl:gap-10">
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        const link = (
          <Link
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cx(
              "relative py-2 text-[1.05rem] font-semibold transition-colors hover:text-cream-50",
              "after:absolute after:inset-x-0 after:bottom-0.5 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-honey-400 after:transition-transform after:duration-300 hover:after:scale-x-100",
              active ? "text-cream-50 after:scale-x-100" : "text-cream-200/90",
            )}
          >
            {item.label}
          </Link>
        );
        return item.href === "/products" && categories.length > 0 ? (
          <Dropdown key={item.href} label="Product categories" items={categories}>
            {link}
          </Dropdown>
        ) : (
          <li key={item.href}>{link}</li>
        );
      })}
    </ul>
  );
}

/** Opens on mouse hover, and with the arrow button for keyboard and touch. */
function Dropdown({ label, items, children }: { label: string; items: NavCategory[]; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <li
      className="relative flex items-center gap-1.5"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      {children}
      <button
        ref={button}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls="product-menu"
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 w-7 items-center justify-center text-cream-200/90 hover:text-cream-50"
      >
        <ChevronDown aria-hidden="true" className={cx("h-4 w-4 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <div id="product-menu" hidden={!open} className="absolute -left-5 top-full pt-3">
        <ul className="w-72 rounded-sm border border-honey-500/25 bg-walnut-900 py-2 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)]">
          {items.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                onClick={() => setOpen(false)}
                className="block px-5 py-2.5 text-[0.98rem] font-medium text-cream-200 transition-colors hover:bg-cream-50/[0.07] hover:text-honey-400"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
