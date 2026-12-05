import Link from "next/link";
import { getDashboard } from "@/lib/admin-data";
import { AdminTitle, Badge, Panel, formatDate } from "@/components/admin/ui";
import { buttonClass } from "@/components/ui/primitives";

export default async function DashboardPage() {
  const d = await getDashboard();
  const stats = [
    { label: "New inquiries", value: d.newInquiries, href: "/admin/inquiries?status=new" },
    { label: "Published products", value: d.products, href: "/admin/products" },
    { label: "Draft products", value: d.drafts, href: "/admin/products" },
    { label: "Categories", value: d.categories, href: "/admin/categories" },
  ];
  return (
    <>
      <AdminTitle title="Dashboard">
        <Link href="/admin/products/new" className={buttonClass("primary", "md")}>
          Add product
        </Link>
      </AdminTitle>

      <div className="grid grid-cols-2 gap-px border border-cream-300 bg-cream-300 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="bg-cream-50 p-5 hover:bg-cream-100">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{s.label}</p>
            <p className="mt-2 font-serif text-4xl text-walnut-900">{s.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between">
        <h2 className="text-xl font-medium">Latest inquiries</h2>
        <Link href="/admin/inquiries" className="text-sm font-semibold text-honey-700">
          View all →
        </Link>
      </div>
      <Panel className="mt-4">
        {d.latest.length === 0 ? (
          <p className="p-6 text-muted">No inquiries yet.</p>
        ) : (
          <ul className="divide-y divide-cream-300">
            {d.latest.map((i) => (
              <li key={i.id}>
                <Link href={`/admin/inquiries/${i.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 p-4 hover:bg-cream-100">
                  <Badge value={i.status} />
                  <span className="font-semibold">{i.name}</span>
                  <span className="text-sm text-muted">{i.product_interest ?? "General"}</span>
                  <span className="ml-auto text-sm text-muted">{formatDate(i.created_at)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}
