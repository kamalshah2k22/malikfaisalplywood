import type { Metadata } from "next";
import Link from "next/link";
import { listProducts } from "@/lib/admin-data";
import { productHref } from "@/lib/catalog";
import { AdminTitle, Badge, Panel } from "@/components/admin/ui";
import { buttonClass } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Products" };

export default async function AdminProductsPage() {
  const products = await listProducts();
  return (
    <>
      <AdminTitle title="Products" intro="Only published products appear on the website.">
        <Link href="/admin/products/new" className={buttonClass("primary", "md")}>Add product</Link>
      </AdminTitle>
      <Panel className="overflow-x-auto">
        {products.length === 0 ? (
          <p className="p-6 text-muted">No products yet. Add the first confirmed product.</p>
        ) : (
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-cream-300 text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="p-3 font-semibold">Product</th>
                <th className="p-3 font-semibold">Category</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Featured</th>
                <th className="p-3 font-semibold"><span className="sr-only">Links</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-300">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-cream-100">
                  <td className="p-3 font-semibold">
                    <Link href={`/admin/products/${p.id}`} className="hover:text-honey-700 hover:underline">{p.name}</Link>
                    {p.images.length === 0 && <span className="ml-2 text-xs font-normal text-honey-700">no photo</span>}
                  </td>
                  <td className="p-3">{p.category?.name ?? "—"}</td>
                  <td className="p-3"><Badge value={p.status} /></td>
                  <td className="p-3">{p.is_featured ? "Yes" : ""}</td>
                  <td className="p-3 text-right">
                    {p.status === "published" && p.category && (
                      <Link href={productHref(p.category.slug, p.slug)} target="_blank" className="text-honey-700 hover:underline">View ↗</Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
    </>
  );
}
