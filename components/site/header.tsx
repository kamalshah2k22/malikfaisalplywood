import { Suspense } from "react";
import Link from "next/link";
import { whatsappHref } from "@/lib/site";
import { Container, buttonClass } from "@/components/ui/primitives";
import { Logo } from "./logo";
import { NavLinks, NavLinksStatic } from "./nav-links";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  const wa = whatsappHref("Hello, I found you on your website. I would like to ask about your products.");
  return (
    <header className="sticky top-0 z-40 border-b border-cream-50/10 bg-walnut-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-cream-50 focus:px-3 focus:py-2 focus:text-walnut-900"
      >
        Skip to content
      </a>
      <Container className="flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <Suspense fallback={<NavLinksStatic />}>
            <NavLinks />
          </Suspense>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact#inquiry" className={buttonClass("onDark", "md")}>
            Get a quotation
          </Link>
        </div>
        <MobileMenu whatsapp={wa} />
      </Container>
    </header>
  );
}
