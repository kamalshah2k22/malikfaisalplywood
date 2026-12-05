"use client";

import { useActionState } from "react";
import { saveTestimonial, type FormState } from "@/app/admin/actions";
import type { Testimonial } from "@/lib/types";
import { Button } from "@/components/ui/primitives";
import { FieldError, FormMessage } from "./ui";

export function TestimonialForm({ testimonial }: { testimonial?: Testimonial }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveTestimonial, {});
  const e = state.errors ?? {};
  const idp = testimonial?.id ?? "new";
  return (
    <form action={action} className="space-y-4">
      {testimonial && <input type="hidden" name="id" value={testimonial.id} />}
      <div>
        <label htmlFor={`quote-${idp}`} className="label">Quote (customer&apos;s exact words)</label>
        <textarea id={`quote-${idp}`} name="quote" rows={3} required defaultValue={testimonial?.quote} className="field" />
        <FieldError id={`quote-${idp}-err`} message={e.quote} />
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_1fr_6rem]">
        <div>
          <label htmlFor={`cn-${idp}`} className="label">Customer name</label>
          <input id={`cn-${idp}`} name="client_name" defaultValue={testimonial?.client_name ?? ""} className="field" />
        </div>
        <div>
          <label htmlFor={`cc-${idp}`} className="label">Company</label>
          <input id={`cc-${idp}`} name="client_company" defaultValue={testimonial?.client_company ?? ""} className="field" />
        </div>
        <div>
          <label htmlFor={`so-${idp}`} className="label">Order</label>
          <input id={`so-${idp}`} name="sort_order" type="number" defaultValue={testimonial?.sort_order ?? 0} className="field" />
        </div>
      </div>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="permission" defaultChecked={!!testimonial} className="mt-1 h-4 w-4 accent-walnut-800" />
        This is a real customer who has given permission to publish this quote and attribution.
      </label>
      <FieldError id={`perm-${idp}-err`} message={e.permission} />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="is_published" defaultChecked={testimonial?.is_published} className="h-4 w-4 accent-walnut-800" />
        Show on the website
      </label>
      <div className="flex items-center gap-3">
        <Button type="submit" size="sm" disabled={pending}>
          {pending ? "Saving…" : testimonial ? "Save" : "Add testimonial"}
        </Button>
      </div>
      <FormMessage state={state} />
    </form>
  );
}
