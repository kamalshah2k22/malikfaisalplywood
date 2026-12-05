import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { CATALOG_TAG, getCatalog } from "@/lib/catalog";
import { nav, site } from "@/lib/site";
import { Container } from "@/components/ui/primitives";
import { PlyEdge } from "@/components/ui/grain";
import { Logo } from "./logo";
import { ContactList } from "./contact-list";

export async function Footer() {
  "use cache";
  cacheLife("days");
  cacheTag(CATALOG_TAG);

  const { categories } = await getCatalog();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ink text-cream-200">
      <PlyEdge plies={9} tone="walnut" className="block h-3 w-full opacity-90" />
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-[0.95rem] text-cream-200/70">
            Plywood and engineered wood panels — ask us for the right grade and thickness for your
            project.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-honey-400">Pages</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-cream-200/80 transition-colors hover:text-cream-50">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-honey-400">Products</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/products/${c.slug}`}
                  className="text-cream-200/80 transition-colors hover:text-cream-50"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-honey-400">Contact</h2>
          <ContactList tone="dark" className="mt-4" compact />
        </div>
      </Container>
      <div className="border-t border-cream-50/10">
        <Container className="flex flex-col gap-2 py-6 text-sm text-cream-200/55 sm:flex-row sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Product photography shown as textures is illustrative until real photos are supplied.</p>
        </Container>
      </div>
    </footer>
  );
}
