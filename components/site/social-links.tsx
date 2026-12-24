import type { ReactNode } from "react";
import { site, type SocialName } from "@/lib/site";
import { cx } from "@/components/ui/primitives";

const icons: Record<SocialName, ReactNode> = {
  Facebook: <path d="M14.5 21v-7.5H17l.5-3h-3V8.8c0-1 .5-1.8 1.8-1.8h1.4V4.3A14 14 0 0 0 15.5 4.100C13 4.1 11.5 5.7 11.5 8.300v2.200H8.700v3h2.800V21" />,
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M16.9 7.100h.01" strokeWidth="2.2" />
    </>
  ),
  LinkedIn: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      <path d="M8 10.500V16.500M8 7.500h.01M12 16.500v-6M12 13c0-1.5 1-2.5 2.2-2.500S16.3 11.3 16.3 13v3.5" />
    </>
  ),
};

/** Social icons. A profile without an address yet in lib/site.ts shows its icon but is not a link. */
export function SocialLinks({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  if (site.social.length === 0) return null;
  const box = cx(
    "grid place-items-center",
    tone === "dark"
      ? "h-11 w-11 rounded-full border border-cream-50/20 text-cream-200"
      : "h-10 w-9 text-walnut-800",
  );
  const hover =
    tone === "dark"
      ? "transition-colors hover:border-honey-400 hover:text-honey-400"
      : "transition-colors hover:text-honey-700";
  return (
    <ul className={cx("flex items-center", tone === "dark" && "gap-3", className)}>
      {site.social.map(({ name, url }) => {
        const icon = (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-[1.2rem] w-[1.2rem]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {icons[name]}
          </svg>
        );
        return (
          <li key={name} aria-hidden={url ? undefined : true}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className={cx(box, hover)}>
                {icon}
              </a>
            ) : (
              <span className={box}>{icon}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
