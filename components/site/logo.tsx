import Link from "next/link";

/** The mark: an M built from three layers of ply, which also reads as a roof. Source files: docs/logo. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="3 3 42 41" className={className} fill="none" strokeWidth="3.6" strokeMiterlimit="10">
      <path d="M5 43V8L24 25 43 8V43" className="stroke-honey-400" />
      <path d="M11 43V21L24 32.8 37 21V43" className="stroke-honey-600" />
      <path d="M17 43V34L24 40.4 31 34V43" className="stroke-honey-200" />
    </svg>
  );
}

/** Logo for dark backgrounds. */
export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-3 sm:gap-3.5"
      aria-label="Malik Faisal Plywood & Hardware, home"
    >
      <LogoMark className="h-10 w-auto shrink-0 sm:h-12" />
      <span className="whitespace-nowrap leading-none">
        <span className="block font-serif text-[1.15rem] font-medium uppercase tracking-[0.07em] text-cream-50 sm:text-[1.45rem] sm:tracking-[0.09em]">
          Malik Faisal
        </span>{" "}
        <span className="mt-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-honey-400 sm:mt-2 sm:text-[0.7rem] sm:tracking-[0.2em]">
          Plywood &amp; Hardware
        </span>
      </span>
    </Link>
  );
}
