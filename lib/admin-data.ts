import "server-only";
import { requireAdmin } from "./auth";
import { normalizeSpecs } from "./catalog";
import type { Category, Inquiry, InquiryStatus, Product, Testimonial } from "./types";

/** Admin reads. Never cached; every call re-checks admin rights. */

export async function getDashboard() {
  const { supabase } = await requireAdmin();
  const count = (q: PromiseLike<{ count: number | null }>) => q.then((r) => r.count ?? 0);
  const [newInquiries, products, drafts, categories, latest] = await Promise.all([
    count(supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("status", "new")),
    count(supabase.from("products").select("id", { count: "exact", head: true }).eq("status", "published")),
    count(supabase.from("products").select("id", { count: "exact", head: true }).eq("status", "draft")),
    count(supabase.from("product_categories").select("id", { count: "exact", head: true })),
    supabase
      .from("inquiries")
      .select("id, name, email, phone, product_interest, message, status, created_at")
      .order("created_at", { ascending: false })
      .limit(6),
  ]);
  return { newInquiries, products, drafts, categories, latest: (latest.data ?? []) as Inquiry[] };
}

export async function listInquiries(status?: InquiryStatus) {
  const { supabase } = await requireAdmin();
  let q = supabase
    .from("inquiries")
    .select("id, name, email, phone, product_interest, message, status, created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (status) q = q.eq("status", status);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return data as Inquiry[];
}

export async function getInquiry(id: string) {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("inquiries")
    .select("id, name, email, phone, product_interest, message, status, created_at")
    .eq("id", id)
    .maybeSingle();
  return data as Inquiry | null;
}

export async function listCategories() {
  const { supabase } = await requireAdmin();
  const [{ data: cats, error }, { data: prods }] = await Promise.all([
    supabase
      .from("product_categories")
      .select("id, name, slug, description, image_url, sort_order")
      .order("sort_order")
      .order("name"),
    supabase.from("products").select("category_id"),
  ]);
  if (error) throw new Error(error.message);
  return (cats as Category[]).map((c) => ({
    ...c,
    productCount: (prods ?? []).filter((p) => p.category_id === c.id).length,
  }));
}

export async function listProducts() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("products")
    .select("id, name, slug, status, is_featured, sort_order, images, updated_at, category:product_categories(name, slug)")
    .order("sort_order")
    .order("name");
  if (error) throw new Error(error.message);
  return data as unknown as Array<
    Pick<Product, "id" | "name" | "slug" | "status" | "is_featured" | "sort_order" | "images"> & {
      updated_at: string;
      category: { name: string; slug: string } | null;
    }
  >;
}

export async function getProductById(id: string) {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
  if (!data) return null;
  return {
    ...(data as Product),
    specifications: normalizeSpecs(data.specifications),
    finish_options: data.finish_options ?? [],
    applications: data.applications ?? [],
    images: data.images ?? [],
  } as Product;
}

export async function listTestimonials() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("testimonials")
    .select("id, quote, client_name, client_company, is_published, sort_order")
    .order("sort_order");
  if (error) throw new Error(error.message);
  return data as Testimonial[];
}
