"use server";

import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";

export type InquiryField = "name" | "email" | "phone" | "product_interest" | "message";

export type InquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<InquiryField, string>>;
  values?: Partial<Record<InquiryField, string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

function clean(v: FormDataEntryValue | null, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Honeypot: real visitors never see or fill this field.
  if (clean(formData.get("company_website"), 200)) {
    return { status: "success", message: "Thank you — your inquiry has been sent." };
  }

  const values = {
    name: clean(formData.get("name"), 120),
    email: clean(formData.get("email"), 200),
    phone: clean(formData.get("phone"), 40),
    product_interest: clean(formData.get("product_interest"), 200),
    message: clean(formData.get("message"), 5000),
  };

  const errors: InquiryState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!values.email && !values.phone) {
    errors.phone = "Please give a phone number or an email so we can reply.";
  }
  if (values.email && !EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.phone && !PHONE_RE.test(values.phone)) errors.phone = "Please enter a valid phone number.";
  if (values.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  if (!isSupabaseConfigured) {
    console.warn("[inquiry] Supabase is not configured — inquiry not stored.");
    return {
      status: "error",
      message:
        "Online inquiries are not connected yet. Please contact us by phone or WhatsApp in the meantime.",
      values,
    };
  }

  // Insert only — no `.select()`, because anonymous visitors cannot read inquiries (RLS).
  const { error } = await createPublicClient()
    .from("inquiries")
    .insert({
      name: values.name,
      email: values.email || null,
      phone: values.phone || null,
      product_interest: values.product_interest || null,
      message: values.message,
    });

  if (error) {
    console.error("[inquiry] insert failed", error);
    return {
      status: "error",
      message: "Sorry, we couldn't send your inquiry just now. Please try again or contact us directly.",
      values,
    };
  }

  return {
    status: "success",
    message: "Thank you — your inquiry has been sent. We'll get back to you as soon as possible.",
  };
}
