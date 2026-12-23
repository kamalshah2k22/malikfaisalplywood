import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Reveal } from "./reveal";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Container({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: ReactNode;
  as?: "div" | "section" | "header" | "footer" | "nav";
}) {
  return <Tag className={cx("mx-auto w-full max-w-[1240px] px-5 sm:px-8 2xl:max-w-[1400px] min-[112rem]:max-w-[1584px]", className)}>{children}</Tag>;
}

type Variant = "primary" | "secondary" | "ghost" | "onDark" | "outlineLight";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xs font-semibold tracking-[0.01em] transition-[background-color,color,border-color,transform] duration-200 ease-out-soft active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-honey-500 text-ink hover:bg-honey-400",
  secondary: "bg-honey-500 text-ink hover:bg-honey-400",
  ghost: "border border-walnut-800/25 text-walnut-800 hover:border-walnut-800 hover:bg-walnut-800/[0.04]",
  onDark: "bg-honey-500 text-ink hover:bg-honey-400",
  outlineLight: "border border-cream-50/35 text-cream-50 hover:border-cream-50 hover:bg-cream-50/[0.06]",
};

const sizes = { md: "h-11 px-5 text-[0.95rem]", lg: "h-13 px-7 text-base", sm: "h-9 px-3.5 text-sm" };

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "md", className?: string) {
  return cx(base, variants[variant], sizes[size], className);
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: keyof typeof sizes }) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}

export function Button({
  variant,
  size,
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: keyof typeof sizes }) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={cx("h-4 w-4", className)} fill="none">
      <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  light?: boolean;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cx("max-w-2xl", className)}>
      {eyebrow && <p className={cx("eyebrow", light && "eyebrow-light")}>{eyebrow}</p>}
      <Tag
        className={cx(
          "mt-4 text-[2rem] font-medium sm:text-[2.6rem]",
          light && "text-cream-50",
          Tag === "h1" && "sm:text-[3.2rem]",
        )}
      >
        {title}
      </Tag>
      {intro && <div className={cx("mt-4 text-lg", light ? "text-cream-200/85" : "text-muted")}>{intro}</div>}
    </Reveal>
  );
}
