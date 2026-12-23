"use server";

import { headers } from "next/headers";
import { rateLimit } from "@/lib/rate-limit";
import { whatsappHref } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";

export type InquiryField =
  | "name"
  | "phone"
  | "city"
  | "product_interest"
  | "thickness"
  | "size"
  | "quantity"
  | "use"
  | "message";

/**
 * - `ready`: details are valid but NOT sent. The visitor sends them on WhatsApp.
 * - `saved`: details were stored for the business to read in the admin panel.
 */
export type InquiryState = {
  status: "idle" | "ready" | "saved" | "error";
  message?: string;
  whatsappUrl?: string | null;
  errors?: Partial<Record<InquiryField, string>>;
  values?: Partial<Record<InquiryField, string>>;
};

const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

function clean(v: FormDataEntryValue | null, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const values = {
    name: clean(formData.get("name"), 120),
    phone: clean(formData.get("phone"), 40),
    city: clean(formData.get("city"), 80),
    product_interest: clean(formData.get("product_interest"), 200),
    thickness: clean(formData.get("thickness"), 60),
    size: clean(formData.get("size"), 60),
    quantity: clean(formData.get("quantity"), 60),
    use: clean(formData.get("use"), 120),
    message: clean(formData.get("message"), 1000),
  };

  const errors: InquiryState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!PHONE_RE.test(values.phone) || values.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "Please enter a phone or WhatsApp number so we can reply.";
  }
  if (!values.product_interest && !values.message) {
    errors.message = "Please choose a product or tell us what you need.";
  }
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  const details = [
    ["City", values.city],
    ["Thickness", values.thickness],
    ["Sheet size", values.size],
    ["Quantity", values.quantity],
    ["Use", values.use],
    ["Message", values.message],
  ]
    .filter(([, v]) => v)
    .map(([label, v]) => `${label}: ${v}`)
    .join("\n");

  const whatsappUrl = whatsappHref(
    [
      "Hello, I would like a quotation.",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      ...(values.product_interest ? [`Product: ${values.product_interest}`] : []),
      ...(details ? [details] : []),
    ].join("\n"),
  );

  const ready: InquiryState = whatsappUrl
    ? {
        status: "ready",
        message: "Your request is ready but not sent yet. Open WhatsApp and press send to reach us.",
        whatsappUrl,
        values,
      }
    : { status: "error", message: "Sorry, we could not send your request. Please try again later.", values };

  // Hidden field that people never see. Skip storage, and never claim the request was sent.
  if (clean(formData.get("mfp_check"), 200)) return ready;
  if (!isSupabaseConfigured) return ready;

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (!rateLimit(`inquiry:${ip}`, 10, 10 * 60 * 1000)) return ready;

  // Insert only, no `.select()`, because anonymous visitors cannot read inquiries (RLS).
  const { error } = await createPublicClient()
    .from("inquiries")
    .insert({
      name: values.name,
      phone: values.phone,
      product_interest: values.product_interest || null,
      message: details || "No further details given.",
    });

  if (error) {
    console.error("[inquiry] insert failed", error);
    return ready;
  }

  return {
    status: "saved",
    message: "Thank you. We have received your request. For a faster reply, you can also send it on WhatsApp.",
    whatsappUrl,
  };
}
