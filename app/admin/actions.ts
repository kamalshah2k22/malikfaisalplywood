"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { CATALOG_TAG, TESTIMONIALS_TAG } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSessionClient } from "@/lib/supabase/server";
import type { InquiryStatus, SpecRow } from "@/lib/types";

export type FormState = { ok?: boolean; message?: string; errors?: Record<string, string> };

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------
const str = (fd: FormData, k: string, max = 5000) => {
  const v = fd.get(k);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
};

const lines = (v: string) =>
  v
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const UUID_RE = /^[0-9a-f-]{36}$/i;

function dbError(error: { code?: string; message: string }, what: string): FormState {
  if (error.code === "23505") return { ok: false, errors: { slug: "That slug is already in use." } };
  if (error.code === "23503") return { ok: false, message: `This ${what} is still in use and can't be removed.` };
  console.error(`[admin] ${what} write failed`, error);
  return { ok: false, message: `Couldn't save the ${what}. ${error.message}` };
}

// ---------------------------------------------------------------------------
// auth
// ---------------------------------------------------------------------------
export async function signIn(_prev: FormState, fd: FormData): Promise<FormState> {
  if (!isSupabaseConfigured) return { ok: false, message: "Supabase is not configured yet." };
  const email = str(fd, "email", 200);
  const password = str(fd, "password", 200);
  if (!email || !password) return { ok: false, message: "Enter your email and password." };

  const supabase = await createSessionClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { ok: false, message: "Incorrect email or password." };

  const { data: row } = await supabase.from("admin_users").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!row) {
    await supabase.auth.signOut();
    return { ok: false, message: "This account does not have admin access." };
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ---------------------------------------------------------------------------
// categories
// ---------------------------------------------------------------------------
export async function saveCategory(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id", 40);
  const name = str(fd, "name", 120);
  const slug = str(fd, "slug", 80) || slugify(name);
  const description = str(fd, "description", 2000) || null;
  const sort_order = Number.parseInt(str(fd, "sort_order", 10) || "0", 10) || 0;

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Name is required.";
  if (!SLUG_RE.test(slug)) errors.slug = "Use lowercase letters, numbers and hyphens.";
  if (Object.keys(errors).length) return { ok: false, errors };

  const row = { name, slug, description, sort_order };
  const { error } =
    id && UUID_RE.test(id)
      ? await supabase.from("product_categories").update(row).eq("id", id)
      : await supabase.from("product_categories").insert(row);
  if (error) return dbError(error, "category");

  updateTag(CATALOG_TAG);
  return { ok: true, message: id ? "Category updated." : "Category added." };
}

export async function deleteCategory(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id", 40);
  if (!UUID_RE.test(id)) return { ok: false, message: "Invalid category." };
  const { error } = await supabase.from("product_categories").delete().eq("id", id);
  if (error) {
    if (error.code === "23503")
      return { ok: false, message: "Move or delete this category's products first." };
    return dbError(error, "category");
  }
  updateTag(CATALOG_TAG);
  return { ok: true, message: "Category deleted." };
}

// ---------------------------------------------------------------------------
// products
// ---------------------------------------------------------------------------
function parseSpecs(text: string): SpecRow[] {
  return lines(text)
    .map((l) => {
      const i = l.indexOf(":");
      return i === -1
        ? { label: l, value: "" }
        : { label: l.slice(0, i).trim(), value: l.slice(i + 1).trim() };
    })
    .filter((r) => r.label);
}

const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export async function saveProduct(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();

  const id = str(fd, "id", 40);
  const name = str(fd, "name", 160);
  const slug = str(fd, "slug", 80) || slugify(name);
  const category_id = str(fd, "category_id", 40);
  const status = str(fd, "status", 20) === "published" ? "published" : "draft";

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Name is required.";
  if (!SLUG_RE.test(slug)) errors.slug = "Use lowercase letters, numbers and hyphens.";
  if (!UUID_RE.test(category_id)) errors.category_id = "Choose a category.";

  const uploads = fd.getAll("new_images").filter((f): f is File => f instanceof File && f.size > 0);
  for (const f of uploads) {
    if (!IMAGE_TYPES.has(f.type)) errors.new_images = "Images must be JPG, PNG, WebP or AVIF.";
    else if (f.size > MAX_IMAGE_BYTES) errors.new_images = "Each image must be under 8 MB.";
  }
  if (Object.keys(errors).length) return { ok: false, errors, message: "Please fix the highlighted fields." };

  // Upload new images to Supabase Storage.
  const uploaded: string[] = [];
  for (const f of uploads) {
    const ext = f.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
    const path = `products/${slug}/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(path, f, {
      contentType: f.type,
      cacheControl: "31536000",
      upsert: false,
    });
    if (error) {
      console.error("[admin] image upload failed", error);
      return { ok: false, message: `Image upload failed: ${error.message}` };
    }
    uploaded.push(supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl);
  }

  const kept = fd.getAll("images").filter((v): v is string => typeof v === "string" && v.startsWith("https://"));

  const row = {
    name,
    slug,
    category_id,
    status,
    summary: str(fd, "summary", 400) || null,
    description: str(fd, "description", 10000) || null,
    specifications: parseSpecs(str(fd, "specifications", 10000)),
    finish_options: lines(str(fd, "finish_options", 4000)),
    applications: lines(str(fd, "applications", 4000)),
    images: [...kept, ...uploaded],
    is_featured: fd.get("is_featured") === "on",
    sort_order: Number.parseInt(str(fd, "sort_order", 10) || "0", 10) || 0,
  };

  if (id && UUID_RE.test(id)) {
    const { error } = await supabase.from("products").update(row).eq("id", id);
    if (error) return dbError(error, "product");
    updateTag(CATALOG_TAG);
    return { ok: true, message: "Product saved." };
  }

  const { data, error } = await supabase.from("products").insert(row).select("id").single();
  if (error) return dbError(error, "product");
  updateTag(CATALOG_TAG);
  redirect(`/admin/products/${data.id}?created=1`);
}

export async function deleteProduct(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id", 40);
  if (!UUID_RE.test(id)) return;
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) console.error("[admin] product delete failed", error);
  updateTag(CATALOG_TAG);
  redirect("/admin/products");
}

// ---------------------------------------------------------------------------
// inquiries
// ---------------------------------------------------------------------------
const INQUIRY_STATUSES: InquiryStatus[] = ["new", "contacted", "closed"];

export async function setInquiryStatus(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id", 40);
  const status = str(fd, "status", 20) as InquiryStatus;
  if (!UUID_RE.test(id) || !INQUIRY_STATUSES.includes(status)) return;
  const { error } = await supabase.from("inquiries").update({ status }).eq("id", id);
  if (error) console.error("[admin] inquiry status update failed", error);
  redirect(`/admin/inquiries/${id}`);
}

export async function deleteInquiry(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id", 40);
  if (!UUID_RE.test(id)) return;
  const { error } = await supabase.from("inquiries").delete().eq("id", id);
  if (error) console.error("[admin] inquiry delete failed", error);
  redirect("/admin/inquiries");
}

// ---------------------------------------------------------------------------
// testimonials (real, permission-confirmed only)
// ---------------------------------------------------------------------------
export async function saveTestimonial(_prev: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id", 40);
  const quote = str(fd, "quote", 1000);
  if (!quote) return { ok: false, errors: { quote: "Quote is required." } };
  if (fd.get("permission") !== "on")
    return { ok: false, errors: { permission: "Confirm the customer has given permission to publish." } };

  const row = {
    quote,
    client_name: str(fd, "client_name", 120) || null,
    client_company: str(fd, "client_company", 160) || null,
    is_published: fd.get("is_published") === "on",
    sort_order: Number.parseInt(str(fd, "sort_order", 10) || "0", 10) || 0,
  };
  const { error } =
    id && UUID_RE.test(id)
      ? await supabase.from("testimonials").update(row).eq("id", id)
      : await supabase.from("testimonials").insert(row);
  if (error) return dbError(error, "testimonial");
  updateTag(TESTIMONIALS_TAG);
  return { ok: true, message: id ? "Testimonial updated." : "Testimonial added." };
}

export async function deleteTestimonial(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = str(fd, "id", 40);
  if (!UUID_RE.test(id)) return;
  const { error } = await supabase.from("testimonials").delete().eq("id", id);
  if (error) console.error("[admin] testimonial delete failed", error);
  updateTag(TESTIMONIALS_TAG);
  redirect("/admin/testimonials");
}
