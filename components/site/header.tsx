import { Suspense } from "react";
import Link from "next/link";
import { getCatalog } from "@/lib/catalog";
import { whatsappHref } from "@/lib/site";
import { Container, buttonClass } from "@/components/ui/primitives";
import { Logo } from "./logo";
import { Topbar } from "./topbar";
import { NavLinks, NavLinksStatic } from "./nav-links";
import { MobileMenu } from "./mobile-menu";

export async function Header() {
  const { categories } = await getCatalog();
  const links = categories.map((c) => ({ href: `/products/${c.slug}`, label: c.name }));
  const wa = whatsappHref("Hello, I found you on your website. I would like to ask about your products.");
  return (
    <header className="relative z-40">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-cream-50 focus:px-3 focus:py-2 focus:text-walnut-900"
      >
        Skip to content
      </a>
      <Topbar />
      {/* Transparent and out of the flow, so it sits on the dark banner every page starts with. */}
      <div className="absolute inset-x-0 top-full">
        <Container className="flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5.25rem]">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <Suspense fallback={<NavLinksStatic categories={links} />}>
              <NavLinks categories={links} />
            </Suspense>
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/contact#inquiry" className={buttonClass("onDark", "lg", "h-14")}>
              Get a quotation
            </Link>
          </div>
          <MobileMenu whatsapp={wa} categories={links} />
        </Container>
      </div>
    </header>
  );
}
