"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { saveProduct, type FormState } from "@/app/admin/actions";
import type { Category, Product } from "@/lib/types";
import { Button } from "@/components/ui/primitives";
import { FieldError, FormMessage, Panel } from "./ui";

export function ProductForm({
  product,
  categories,
  created,
}: {
  product?: Product;
  categories: Pick<Category, "id" | "name">[];
  created?: boolean;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    saveProduct,
    created ? { ok: true, message: "Product created." } : {},
  );
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const e = state.errors ?? {};

  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
      {product && <input type="hidden" name="id" value={product.id} />}

      <div className="space-y-6">
        <FormMessage state={state} />
        <Panel className="space-y-5 p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="label">Name *</label>
              <input id="name" name="name" required defaultValue={product?.name} aria-invalid={!!e.name} aria-describedby="name-err" className="field" />
              <FieldError id="name-err" message={e.name} />
            </div>
            <div>
              <label htmlFor="slug" className="label">URL slug</label>
              <input id="slug" name="slug" defaultValue={product?.slug} placeholder="auto from name" aria-invalid={!!e.slug} aria-describedby="slug-err" className="field" />
              <FieldError id="slug-err" message={e.slug} />
            </div>
          </div>
          <div>
            <label htmlFor="summary" className="label">Short summary</label>
            <input id="summary" name="summary" maxLength={400} defaultValue={product?.summary ?? ""} className="field" />
            <p className="mt-1 text-xs text-muted">One or two sentences shown on product cards and in search results.</p>
          </div>
          <div>
            <label htmlFor="description" className="label">Description</label>
            <textarea id="description" name="description" rows={6} defaultValue={product?.description ?? ""} className="field" />
            <p className="mt-1 text-xs text-muted">Leave a blank line between paragraphs.</p>
          </div>
        </Panel>

        <Panel className="space-y-5 p-6">
          <div>
            <label htmlFor="specifications" className="label">Specifications</label>
            <textarea
              id="specifications"
              name="specifications"
              rows={8}
              defaultValue={product?.specifications.map((s) => `${s.label}: ${s.value}`).join("\n")}
              placeholder={"Thickness: 4mm, 6mm, 12mm, 18mm\nSheet size: 8 × 4 ft\nGlue type: BWR"}
              className="field font-mono text-sm"
            />
            <p className="mt-1 text-xs text-muted">One per line, written as <code>Label: Value</code>. Only enter confirmed specifications.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="finish_options" className="label">Grain &amp; finish options</label>
              <textarea id="finish_options" name="finish_options" rows={5} defaultValue={product?.finish_options.join("\n")} className="field" />
              <p className="mt-1 text-xs text-muted">One per line.</p>
            </div>
            <div>
              <label htmlFor="applications" className="label">Applications</label>
              <textarea id="applications" name="applications" rows={5} defaultValue={product?.applications.join("\n")} className="field" />
              <p className="mt-1 text-xs text-muted">One per line.</p>
            </div>
          </div>
        </Panel>

        <Panel className="p-6">
          <h2 className="label">Images</h2>
          {images.length > 0 && (
            <ul className="mb-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {images.map((src, i) => (
                <li key={src} className="relative">
                  <input type="hidden" name="images" value={src} />
                  <div className="relative aspect-square overflow-hidden rounded-xs border border-cream-300">
                    <Image src={src} alt="" fill sizes="160px" className="object-cover" />
                  </div>
                  <div className="mt-1 flex justify-between text-xs">
                    <span className="text-muted">{i === 0 ? "Main image" : `#${i + 1}`}</span>
                    <span className="flex gap-2">
                      {i > 0 && (
                        <button type="button" className="text-walnut-800 hover:underline" onClick={() => setImages((list) => [src, ...list.filter((x) => x !== src)])}>
                          Make main
                        </button>
                      )}
                      <button type="button" className="text-danger hover:underline" onClick={() => setImages((list) => list.filter((x) => x !== src))}>
                        Remove
                      </button>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <label htmlFor="new_images" className="text-sm text-muted">Upload photos (JPG, PNG, WebP or AVIF, up to 8 MB each)</label>
          <input id="new_images" name="new_images" type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" className="mt-2 block w-full text-sm file:mr-3 file:rounded-xs file:border-0 file:bg-walnut-800 file:px-3 file:py-2 file:text-cream-50" aria-describedby="img-err" />
          <FieldError id="img-err" message={e.new_images} />
          <p className="mt-2 text-xs text-muted">Use real photographs of the product — sheets, grain close-ups and edges.</p>
        </Panel>
      </div>

      <div className="space-y-6">
        <Panel className="space-y-5 p-6 xl:sticky xl:top-6">
          <div>
            <label htmlFor="status" className="label">Status</label>
            <select id="status" name="status" defaultValue={product?.status ?? "draft"} className="field">
              <option value="draft">Draft — hidden from the website</option>
              <option value="published">Published — visible on the website</option>
            </select>
          </div>
          <div>
            <label htmlFor="category_id" className="label">Category *</label>
            <select id="category_id" name="category_id" required defaultValue={product?.category_id ?? ""} aria-invalid={!!e.category_id} aria-describedby="cat-err" className="field">
              <option value="" disabled>Choose…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <FieldError id="cat-err" message={e.category_id} />
          </div>
          <div>
            <label htmlFor="sort_order" className="label">Sort order</label>
            <input id="sort_order" name="sort_order" type="number" defaultValue={product?.sort_order ?? 0} className="field" />
            <p className="mt-1 text-xs text-muted">Lower numbers appear first.</p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="is_featured" defaultChecked={product?.is_featured} className="h-4 w-4 accent-walnut-800" />
            Feature on the home page
          </label>
          <Button type="submit" disabled={pending} className="w-full">
            {pending ? "Saving…" : product ? "Save changes" : "Create product"}
          </Button>
        </Panel>
      </div>
    </form>
  );
}
