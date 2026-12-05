import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { signOut } from "../actions";
import { Logo } from "@/components/site/logo";

// Every admin view depends on the signed-in user, so navigations are allowed to block.
export const instant = false;

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/testimonials", label: "Testimonials" },
];

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <aside className="bg-walnut-900 text-cream-100 lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0">
        <div className="flex items-center justify-between px-5 py-5 lg:block">
          <Logo />
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-cream-200/50 lg:mt-3">Admin</p>
        </div>
        <nav aria-label="Admin" className="overflow-x-auto px-3 pb-3 lg:pb-0">
          <ul className="flex gap-1 lg:block lg:space-y-0.5">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block whitespace-nowrap rounded-xs px-3 py-2 text-[0.95rem] text-cream-100/80 hover:bg-cream-50/10 hover:text-cream-50"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden px-5 py-6 text-sm lg:block">
          <Link href="/" className="text-cream-200/60 hover:text-cream-50">
            ← View website
          </Link>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <Suspense fallback={<p className="p-8 text-muted">Loading…</p>}>
          <Gate>{children}</Gate>
        </Suspense>
      </div>
    </div>
  );
}

async function Gate({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <>
      <div className="flex items-center justify-end gap-4 border-b border-cream-300 bg-cream-50 px-6 py-3 text-sm">
        <span className="text-muted">{admin.email}</span>
        <form action={signOut}>
          <button type="submit" className="font-semibold text-walnut-800 hover:text-honey-700">
            Sign out
          </button>
        </form>
      </div>
      <div className="px-5 py-8 sm:px-8 lg:px-10">{children}</div>
    </>
  );
}
