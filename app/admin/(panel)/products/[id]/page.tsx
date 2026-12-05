import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById, listCategories } from "@/lib/admin-data";
import { deleteProduct } from "../../../actions";
import { ProductForm } from "@/components/admin/product-form";
import { AdminTitle } from "@/components/admin/ui";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";

export const metadata: Metadata = { title: "Edit product" };

export default async function EditProductPage({ params, searchParams }: PageProps<"/admin/products/[id]">) {
  const [{ id }, { created }] = await Promise.all([params, searchParams]);
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [product, categories] = await Promise.all([getProductById(id), listCategories()]);
  if (!product) notFound();

  return (
    <>
      <Link href="/admin/products" className="text-sm text-muted hover:text-walnut-900">← All products</Link>
      <AdminTitle title={product.name}>
        <form action={deleteProduct}>
          <input type="hidden" name="id" value={product.id} />
          <ConfirmSubmit message={`Delete “${product.name}” permanently?`}>Delete product</ConfirmSubmit>
        </form>
      </AdminTitle>
      <ProductForm key={product.id} product={product} categories={categories} created={created === "1"} />
    </>
  );
}
