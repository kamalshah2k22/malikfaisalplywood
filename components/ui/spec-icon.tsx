import { Droplets, Layers, PaintRoller, Ruler, Scaling, ShieldCheck, type LucideIcon } from "lucide-react";

const rules: [RegExp, LucideIcon][] = [
  [/thick/i, Ruler],
  [/sheet|size/i, Scaling],
  [/moist|water/i, Droplets],
  [/grade|glue/i, ShieldCheck],
  [/finish|surface|face/i, PaintRoller],
];

/** Icon that matches a specification label, including labels typed in the admin panel. */
export function SpecIcon({ label, className = "h-4 w-4" }: { label: string; className?: string }) {
  const Icon = rules.find(([test]) => test.test(label))?.[1] ?? Layers;
  return <Icon aria-hidden="true" strokeWidth={1.75} className={className} />;
}
