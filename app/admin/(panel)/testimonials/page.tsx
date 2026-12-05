import type { Metadata } from "next";
import { listTestimonials } from "@/lib/admin-data";
import { deleteTestimonial } from "../../actions";
import { TestimonialForm } from "@/components/admin/testimonial-form";
import { AdminTitle, Badge, Panel } from "@/components/admin/ui";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";

export const metadata: Metadata = { title: "Testimonials" };

export default async function AdminTestimonialsPage() {
  const items = await listTestimonials();
  return (
    <>
      <AdminTitle
        title="Testimonials"
        intro="Only real quotes from customers who agreed to be published. The website hides this section while none are published."
      />
      <Panel className="mb-8 p-6">
        <h2 className="mb-4 text-lg font-medium">Add a testimonial</h2>
        <TestimonialForm />
      </Panel>
      <div className="space-y-4">
        {items.map((t) => (
          <Panel key={t.id} className="p-6">
            <div className="mb-4"><Badge value={t.is_published ? "published" : "draft"} /></div>
            <TestimonialForm key={`${t.id}-${t.is_published}`} testimonial={t} />
            <form action={deleteTestimonial} className="mt-3">
              <input type="hidden" name="id" value={t.id} />
              <ConfirmSubmit message="Delete this testimonial?">Delete</ConfirmSubmit>
            </form>
          </Panel>
        ))}
      </div>
    </>
  );
}
