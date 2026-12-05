import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { isSupabaseConfigured } from "./supabase/config";
import { createPublicClient } from "./supabase/public";
import { placeholderCategories, placeholderProducts } from "./placeholder-catalog";
import type {
  Category,
  CategoryWithProducts,
  Product,
  ProductWithCategory,
  SpecRow,
  Testimonial,
} from "./types";

export const CATALOG_TAG = "catalog";
export const TESTIMONIALS_TAG = "testimonials";

export type Catalog = {
  categories: CategoryWithProducts[];
  /** True when showing preview data because Supabase isn't connected yet. */
  isPlaceholder: boolean;
};

const PRODUCT_COLUMNS =
  "id, category_id, name, slug, summary, description, specifications, finish_options, applications, images, is_featured, status, sort_order";

export function normalizeSpecs(value: unknown): SpecRow[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((r): r is { label: unknown; value: unknown } => typeof r === "object" && r !== null)
    .map((r) => ({ label: String(r.label ?? "").trim(), value: String(r.value ?? "").trim() }))
    .filter((r) => r.label.length > 0);
}

function normalizeProduct(row: Record<string, unknown>): Product {
  return {
    ...(row as unknown as Product),
    specifications: normalizeSpecs(row.specifications),
    finish_options: (row.finish_options as string[] | null) ?? [],
    applications: (row.applications as string[] | null) ?? [],
    images: (row.images as string[] | null) ?? [],
  };
}

function group(categories: Category[], products: Product[]): CategoryWithProducts[] {
  return categories.map((c) => ({
    ...c,
    products: products.filter((p) => p.category_id === c.id),
  }));
}

/**
 * The whole public catalogue (categories + published products). The catalogue
 * is small, so one cached read feeds every public page; admin edits call
 * `updateTag(CATALOG_TAG)` to refresh it.
 */
export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheTag(CATALOG_TAG);
  cacheLife("hours");

  if (!isSupabaseConfigured) {
    return { categories: group(placeholderCategories, placeholderProducts), isPlaceholder: true };
  }

  const supabase = createPublicClient();
  const [cats, prods] = await Promise.all([
    supabase
      .from("product_categories")
      .select("id, name, slug, description, image_url, sort_order")
      .order("sort_order")
      .order("name"),
    supabase
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("status", "published")
      .order("sort_order")
      .order("name"),
  ]);

  if (cats.error || prods.error) {
    console.error("[catalog] Supabase read failed", cats.error ?? prods.error);
    return { categories: [], isPlaceholder: false };
  }

  return {
    categories: group(cats.data as Category[], (prods.data ?? []).map(normalizeProduct)),
    isPlaceholder: false,
  };
}

export async function getCategory(slug: string) {
  const { categories, isPlaceholder } = await getCatalog();
  const category = categories.find((c) => c.slug === slug) ?? null;
  return { category, categories, isPlaceholder };
}

export async function getProduct(categorySlug: string, productSlug: string) {
  const { categories, isPlaceholder } = await getCatalog();
  const category = categories.find((c) => c.slug === categorySlug);
  const product = category?.products.find((p) => p.slug === productSlug);
  if (!category || !product) return null;
  return {
    product,
    category,
    related: category.products.filter((p) => p.id !== product.id).slice(0, 3),
    isPlaceholder,
  };
}

export function withCategory(categories: CategoryWithProducts[]): ProductWithCategory[] {
  return categories.flatMap((c) =>
    c.products.map((p) => ({ ...p, category: { id: c.id, name: c.name, slug: c.slug } })),
  );
}

export async function getFeaturedProducts(limit = 4) {
  const { categories } = await getCatalog();
  const all = withCategory(categories);
  const featured = all.filter((p) => p.is_featured);
  return (featured.length ? featured : all).slice(0, limit);
}

/** Published, permission-confirmed testimonials only. Empty → section hidden. */
export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheTag(TESTIMONIALS_TAG);
  cacheLife("hours");

  if (!isSupabaseConfigured) return [];

  const { data, error } = await createPublicClient()
    .from("testimonials")
    .select("id, quote, client_name, client_company, is_published, sort_order")
    .eq("is_published", true)
    .order("sort_order");

  if (error) {
    console.error("[testimonials] Supabase read failed", error);
    return [];
  }
  return data as Testimonial[];
}

export function productHref(categorySlug: string, productSlug: string) {
  return `/products/${categorySlug}/${productSlug}`;
}
