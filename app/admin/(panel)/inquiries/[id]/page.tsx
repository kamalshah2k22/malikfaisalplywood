import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getInquiry } from "@/lib/admin-data";
import { deleteInquiry, setInquiryStatus } from "../../../actions";
import { AdminTitle, Badge, Panel, formatDate } from "@/components/admin/ui";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";
import { buttonClass } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Inquiry" };

export default async function InquiryPage({ params }: PageProps<"/admin/inquiries/[id]">) {
  const { id } = await params;
  const inquiry = /^[0-9a-f-]{36}$/i.test(id) ? await getInquiry(id) : null;
  if (!inquiry) notFound();

  const waDigits = inquiry.phone?.replace(/\D/g, "");

  return (
    <>
      <Link href="/admin/inquiries" className="text-sm text-muted hover:text-walnut-900">← All inquiries</Link>
      <AdminTitle title={inquiry.name} intro={`Received ${formatDate(inquiry.created_at)}`}>
        <Badge value={inquiry.status} />
      </AdminTitle>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Panel className="p-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Product of interest</h2>
          <p className="mt-1 text-lg">{inquiry.product_interest ?? "General inquiry"}</p>
          <h2 className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Message</h2>
          <p className="mt-2 whitespace-pre-wrap">{inquiry.message}</p>
        </Panel>

        <div className="space-y-6">
          <Panel className="p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Contact</h2>
            <dl className="mt-3 space-y-2">
              <div><dt className="sr-only">Phone</dt><dd>{inquiry.phone ? <a className="underline" href={`tel:${inquiry.phone}`}>{inquiry.phone}</a> : "No phone given"}</dd></div>
              <div><dt className="sr-only">Email</dt><dd>{inquiry.email ? <a className="underline" href={`mailto:${inquiry.email}`}>{inquiry.email}</a> : "No email given"}</dd></div>
            </dl>
            {waDigits && (
              <a href={`https://wa.me/${waDigits}`} target="_blank" rel="noopener noreferrer" className={buttonClass("ghost", "sm", "mt-4")}>
                Open in WhatsApp
              </a>
            )}
          </Panel>

          <Panel className="p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Status</h2>
            <form action={setInquiryStatus} className="mt-3 flex gap-2">
              <input type="hidden" name="id" value={inquiry.id} />
              <select name="status" defaultValue={inquiry.status} className="field" aria-label="Status">
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="closed">Closed</option>
              </select>
              <button type="submit" className={buttonClass("primary", "md")}>Update</button>
            </form>
          </Panel>

          <form action={deleteInquiry}>
            <input type="hidden" name="id" value={inquiry.id} />
            <ConfirmSubmit message="Delete this inquiry permanently?">Delete inquiry</ConfirmSubmit>
          </form>
        </div>
      </div>
    </>
  );
}
