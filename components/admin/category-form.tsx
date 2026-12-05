"use client";

import { useActionState } from "react";
import { deleteCategory, saveCategory, type FormState } from "@/app/admin/actions";
import type { Category } from "@/lib/types";
import { Button, buttonClass } from "@/components/ui/primitives";
import { FieldError, FormMessage } from "./ui";

export function CategoryForm({ category, productCount = 0 }: { category?: Category; productCount?: number }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveCategory, {});
  const [delState, delAction, deleting] = useActionState<FormState, FormData>(deleteCategory, {});
  const e = state.errors ?? {};
  const idp = category?.id ?? "new";

  return (
    <div className="space-y-3">
      <form action={action} className="grid gap-4 md:grid-cols-[1fr_1fr_6rem]">
        {category && <input type="hidden" name="id" value={category.id} />}
        <div>
          <label htmlFor={`name-${idp}`} className="label">Name</label>
          <input id={`name-${idp}`} name="name" required defaultValue={category?.name} className="field" />
          <FieldError id={`name-${idp}-err`} message={e.name} />
        </div>
        <div>
          <label htmlFor={`slug-${idp}`} className="label">URL slug</label>
          <input id={`slug-${idp}`} name="slug" defaultValue={category?.slug} placeholder="auto from name" className="field" />
          <FieldError id={`slug-${idp}-err`} message={e.slug} />
        </div>
        <div>
          <label htmlFor={`sort-${idp}`} className="label">Order</label>
          <input id={`sort-${idp}`} name="sort_order" type="number" defaultValue={category?.sort_order ?? 0} className="field" />
        </div>
        <div className="md:col-span-3">
          <label htmlFor={`desc-${idp}`} className="label">Description</label>
          <textarea id={`desc-${idp}`} name="description" rows={2} defaultValue={category?.description ?? ""} className="field" />
        </div>
        <div className="flex flex-wrap items-center gap-3 md:col-span-3">
          <Button type="submit" size="sm" disabled={pending}>
            {pending ? "Saving…" : category ? "Save" : "Add category"}
          </Button>
          {category && (
            <span className="text-sm text-muted">
              {productCount} {productCount === 1 ? "product" : "products"}
            </span>
          )}
        </div>
      </form>
      {category && (
        <form
          action={delAction}
          onSubmit={(ev) => {
            if (!window.confirm(`Delete the category “${category.name}”?`)) ev.preventDefault();
          }}
        >
          <input type="hidden" name="id" value={category.id} />
          <button
            type="submit"
            disabled={deleting || productCount > 0}
            title={productCount > 0 ? "Move or delete its products first" : undefined}
            className={buttonClass("ghost", "sm", "border-danger/40 text-danger hover:border-danger")}
          >
            Delete category
          </button>
        </form>
      )}
      <FormMessage state={state} />
      <FormMessage state={delState} />
    </div>
  );
}
