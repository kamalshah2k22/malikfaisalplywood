"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitInquiry, type InquiryField, type InquiryState } from "@/app/actions/inquiry";
import { Button, cx } from "@/components/ui/primitives";

export type ProductOption = { group: string; options: string[] };

const initial: InquiryState = { status: "idle" };

export function InquiryForm({
  productOptions,
  defaultProduct,
  className,
}: {
  productOptions: ProductOption[];
  defaultProduct?: string;
  className?: string;
}) {
  const [state, action, pending] = useActionState(submitInquiry, initial);
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const err = (f: InquiryField) => state.errors?.[f];
  const val = (f: InquiryField) => state.values?.[f];
  const known = new Set(productOptions.flatMap((g) => g.options));
  const preset = val("product_interest") ?? defaultProduct ?? "";

  return (
    <form ref={formRef} action={action} noValidate className={cx("space-y-5", className)}>
      <div
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className={cx(
          "outline-none",
          state.status === "success" && "border-l-2 border-success bg-success/10 px-4 py-3 text-success",
          state.status === "error" && "border-l-2 border-danger bg-danger/5 px-4 py-3 text-danger",
        )}
      >
        {state.status !== "idle" && state.message}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" error={err("name")} required>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={val("name")}
            aria-invalid={!!err("name")}
            aria-describedby={err("name") ? "name-error" : undefined}
            className="field"
          />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" error={err("phone")}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            defaultValue={val("phone")}
            aria-invalid={!!err("phone")}
            aria-describedby={err("phone") ? "phone-error" : "contact-hint"}
            className="field"
          />
        </Field>
      </div>

      <Field id="email" label="Email" error={err("email")}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={val("email")}
          aria-invalid={!!err("email")}
          aria-describedby={err("email") ? "email-error" : "contact-hint"}
          className="field"
        />
      </Field>
      <p id="contact-hint" className="-mt-3 text-sm text-muted">
        Give us at least a phone number or an email so we can reply.
      </p>

      <Field id="product_interest" label="Product of interest">
        <select
          key={preset}
          id="product_interest"
          name="product_interest"
          defaultValue={preset}
          className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22><path d=%22M5 8l5 5 5-5%22 fill=%22none%22 stroke=%22%236b5b4a%22 stroke-width=%221.6%22/></svg>')] bg-[length:1.1rem] bg-[right_0.8rem_center] bg-no-repeat pr-10"
        >
          <option value="">Not sure yet / general inquiry</option>
          {preset && !known.has(preset) && <option value={preset}>{preset}</option>}
          {productOptions.map((g) => (
            <optgroup key={g.group} label={g.group}>
              {g.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Field>

      <Field id="message" label="Your requirement" error={err("message")} required>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          defaultValue={val("message")}
          placeholder="e.g. quantity, thickness, sheet size, where it will be used, delivery city"
          aria-invalid={!!err("message")}
          aria-describedby={err("message") ? "message-error" : undefined}
          className="field resize-y"
        />
      </Field>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Sending…" : "Send inquiry"}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
        {required && (
          <span className="text-honey-700" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
