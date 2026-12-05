"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";
import { cx } from "@/components/ui/primitives";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinksStatic({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  return <Links pathname={null} variant={variant} />;
}

export function NavLinks({
  variant = "desktop",
  onNavigate,
}: {
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return <Links pathname={pathname} variant={variant} onNavigate={onNavigate} />;
}

function Links({
  pathname,
  variant,
  onNavigate,
}: {
  pathname: string | null;
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  return (
    <ul className={variant === "desktop" ? "flex items-center gap-1" : "flex flex-col"}>
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cx(
                variant === "desktop"
                  ? "relative px-3.5 py-2 text-[0.95rem] font-medium text-cream-100/80 transition-colors hover:text-cream-50"
                  : "block border-b border-cream-50/10 py-4 font-serif text-2xl text-cream-100",
                variant === "desktop" &&
                  "after:absolute after:inset-x-3.5 after:-bottom-px after:h-[2px] after:origin-left after:scale-x-0 after:bg-honey-500 after:transition-transform after:duration-300 hover:after:scale-x-100",
                active && variant === "desktop" && "text-cream-50 after:scale-x-100",
                active && variant === "mobile" && "text-honey-400",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
