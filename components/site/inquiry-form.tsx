"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitInquiry, type InquiryField, type InquiryState } from "@/app/actions/inquiry";
import { Button, buttonClass, cx } from "@/components/ui/primitives";

export type ProductOption = { group: string; options: string[] };

const initial: InquiryState = { status: "idle" };

export function InquiryForm({
  productOptions,
  defaults,
  className,
}: {
  productOptions: ProductOption[];
  /** Starting values, for example from a product page link. */
  defaults?: Partial<Record<InquiryField, string>>;
  className?: string;
}) {
  const [state, action, pending] = useActionState(submitInquiry, initial);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const err = (f: InquiryField) => state.errors?.[f];
  const val = (f: InquiryField) => state.values?.[f] ?? defaults?.[f];
  const known = new Set(productOptions.flatMap((g) => g.options));
  const preset = val("product_interest") ?? "";
  const done = state.status === "ready" || state.status === "saved";

  return (
    <form action={action} noValidate className={cx("relative space-y-5", className)}>
      <div
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className={cx(
          "scroll-mt-28 outline-none",
          done && "border-l-2 border-success bg-success/10 px-4 py-4 text-walnut-900",
          state.status === "error" && "border-l-2 border-danger bg-danger/5 px-4 py-3 text-danger",
        )}
      >
        {state.status !== "idle" && <p>{state.message}</p>}
        {done && state.whatsappUrl && (
          <a
            href={state.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("primary", "lg", "mt-4 w-full sm:w-auto")}
          >
            Open WhatsApp to send
          </a>
        )}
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
        <Field id="phone" label="Phone or WhatsApp" error={err("phone")} required>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            defaultValue={val("phone")}
            aria-invalid={!!err("phone")}
            aria-describedby={err("phone") ? "phone-error" : undefined}
            className="field"
          />
        </Field>
        <Field id="product_interest" label="Product">
          <select
            key={preset}
            id="product_interest"
            name="product_interest"
            defaultValue={preset}
            className="field field-select"
          >
            <option value="">Not sure yet</option>
            {preset && !known.has(preset) && <option value={preset}>{preset}</option>}
            {productOptions.map((g) =>
              g.options.length === 1 && g.options[0] === g.group ? (
                <option key={g.group} value={g.group}>
                  {g.group}
                </option>
              ) : (
                <optgroup key={g.group} label={g.group}>
                  {g.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </optgroup>
              ),
            )}
          </select>
        </Field>
        <Text id="city" label="City" value={val("city")} autoComplete="address-level2" />
        <Text id="thickness" label="Thickness" value={val("thickness")} placeholder="For example 18 mm" />
        <Text id="size" label="Sheet size" value={val("size")} placeholder="For example 8 x 4 ft" />
        <Text id="quantity" label="Quantity" value={val("quantity")} placeholder="Number of sheets" />
        <Text id="use" label="Where will it be used?" value={val("use")} placeholder="For example kitchen cabinets" />
      </div>

      <Field id="message" label="Anything else" error={err("message")}>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1000}
          defaultValue={val("message")}
          aria-invalid={!!err("message")}
          aria-describedby={err("message") ? "message-error" : undefined}
          className="field resize-y"
        />
      </Field>

      {/* Spam trap, hidden from people and assistive tech. The name is meaningless so browsers do not autofill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="mfp_check">Leave this empty</label>
        <input id="mfp_check" name="mfp_check" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Preparing..." : "Prepare my request"}
      </Button>
    </form>
  );
}

function Text({
  id,
  label,
  value,
  ...rest
}: { id: InquiryField; label: string; value?: string } & Pick<
  React.ComponentProps<"input">,
  "placeholder" | "autoComplete"
>) {
  return (
    <Field id={id} label={label}>
      <input id={id} name={id} maxLength={80} defaultValue={value} className="field" {...rest} />
    </Field>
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
