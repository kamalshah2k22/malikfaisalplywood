import type { Metadata } from "next";
import Link from "next/link";
import { listInquiries } from "@/lib/admin-data";
import type { InquiryStatus } from "@/lib/types";
import { AdminTitle, Badge, Panel, formatDate } from "@/components/admin/ui";
import { cx } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Inquiries" };

const filters: Array<{ value?: InquiryStatus; label: string }> = [
  { label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
];

export default async function InquiriesPage({ searchParams }: PageProps<"/admin/inquiries">) {
  const { status } = await searchParams;
  const active = filters.find((f) => f.value === status)?.value;
  const inquiries = await listInquiries(active);

  return (
    <>
      <AdminTitle title="Inquiries" intro="Submissions from the Send Inquiry form on the website." />
      <nav aria-label="Filter by status" className="mb-4 flex flex-wrap gap-2">
        {filters.map((f) => (
          <Link
            key={f.label}
            href={f.value ? `/admin/inquiries?status=${f.value}` : "/admin/inquiries"}
            aria-current={active === f.value ? "page" : undefined}
            className={cx(
              "rounded-xs border px-3 py-1.5 text-sm",
              active === f.value ? "border-walnut-800 bg-walnut-800 text-cream-50" : "border-cream-300 hover:border-walnut-800",
            )}
          >
            {f.label}
          </Link>
        ))}
      </nav>
      <Panel className="overflow-x-auto">
        {inquiries.length === 0 ? (
          <p className="p-6 text-muted">No inquiries{active ? ` with status “${active}”` : ""}.</p>
        ) : (
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-cream-300 text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Name</th>
                <th className="p-3 font-semibold">Contact</th>
                <th className="p-3 font-semibold">Product</th>
                <th className="p-3 font-semibold">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-300">
              {inquiries.map((i) => (
                <tr key={i.id} className="hover:bg-cream-100">
                  <td className="p-3"><Badge value={i.status} /></td>
                  <td className="p-3 font-semibold">
                    <Link href={`/admin/inquiries/${i.id}`} className="hover:text-honey-700 hover:underline">{i.name}</Link>
                  </td>
                  <td className="p-3 text-muted">{[i.phone, i.email].filter(Boolean).join(" · ")}</td>
                  <td className="p-3">{i.product_interest ?? "—"}</td>
                  <td className="whitespace-nowrap p-3 text-muted">{formatDate(i.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
    </>
  );
}
