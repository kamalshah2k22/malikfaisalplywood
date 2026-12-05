import type { Metadata } from "next";
import { listCategories } from "@/lib/admin-data";
import { CategoryForm } from "@/components/admin/category-form";
import { AdminTitle, Panel } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Categories" };

export default async function AdminCategoriesPage() {
  const categories = await listCategories();
  return (
    <>
      <AdminTitle title="Categories" intro="Product categories shown on the Products page and in the footer." />
      <Panel className="mb-8 p-6">
        <h2 className="mb-4 text-lg font-medium">Add a category</h2>
        <CategoryForm />
      </Panel>
      <div className="space-y-4">
        {categories.map((c) => (
          <Panel key={c.id} className="p-6">
            <CategoryForm key={`${c.id}-${c.slug}-${c.sort_order}`} category={c} productCount={c.productCount} />
          </Panel>
        ))}
      </div>
    </>
  );
}
