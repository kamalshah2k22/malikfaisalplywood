import type { Metadata } from "next";
import Link from "next/link";
import { listCategories } from "@/lib/admin-data";
import { ProductForm } from "@/components/admin/product-form";
import { AdminTitle } from "@/components/admin/ui";

export const metadata: Metadata = { title: "New product" };

export default async function NewProductPage() {
  const categories = await listCategories();
  return (
    <>
      <Link href="/admin/products" className="text-sm text-muted hover:text-walnut-900">← All products</Link>
      <AdminTitle title="New product" />
      {categories.length === 0 ? (
        <p className="text-muted">
          Create a <Link href="/admin/categories" className="underline">category</Link> first.
        </p>
      ) : (
        <ProductForm categories={categories} />
      )}
    </>
  );
}
