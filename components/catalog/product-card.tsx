import Link from "next/link";
import type { Product } from "@/lib/types";
import { productHref } from "@/lib/catalog";
import { Arrow, cx } from "@/components/ui/primitives";
import { SpecIcon } from "@/components/ui/spec-icon";
import { ProductMedia } from "./product-media";

type Props = {
  product: Product;
  category: { name: string; slug: string };
  /** catalog: archive grid · feature: home showcase · compact: related list */
  variant?: "catalog" | "feature" | "compact";
  seed?: number;
  className?: string;
};

export function ProductCard({ product, category, variant = "catalog", seed = 3, className }: Props) {
  const href = productHref(category.slug, product.slug);
  const keySpecs = product.specifications.slice(0, 2);

  if (variant === "compact") {
    return (
      <Link href={href} className={cx("group flex items-center gap-4 border-t border-cream-300 py-4", className)}>
        <ProductMedia
          src={product.images[0]}
          alt={product.name}
          toneKey={category.slug}
          seed={seed}
          showLabel={false}
          sizes="96px"
          className="aspect-square w-20 shrink-0 rounded-xs"
        />
        <span className="min-w-0 flex-1">
          <span className="block font-serif text-lg text-walnut-900 group-hover:text-honey-700">{product.name}</span>
          {product.summary && <span className="mt-0.5 line-clamp-1 block text-sm text-muted">{product.summary}</span>}
        </span>
        <Arrow className="text-honey-700 transition-transform group-hover:translate-x-1" />
      </Link>
    );
  }

  if (variant === "feature") {
    return (
      <Link href={href} className={cx("group block", className)}>
        <ProductMedia
          src={product.images[0]}
          alt={product.name}
          toneKey={category.slug}
          seed={seed}
          className="aspect-[4/3] rounded-xs sm:aspect-[4/5]"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        <p className="mt-4 text-sm font-semibold text-honey-700">{category.name}</p>
        <h3 className="mt-1.5 text-xl font-medium transition-colors group-hover:text-honey-700">{product.name}</h3>
        {product.summary && <p className="mt-2 line-clamp-3 text-[0.95rem] text-muted">{product.summary}</p>}
      </Link>
    );
  }

  return (
    <article className={cx("group relative flex flex-col overflow-hidden rounded-xs bg-walnut-800", className)}>
      <ProductMedia
        src={product.images[0]}
        alt={product.name}
        toneKey={category.slug}
        seed={seed}
        className="aspect-[4/3]"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.3rem] font-medium text-cream-50">
          <Link href={href} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        {product.summary && <p className="mt-2 line-clamp-3 text-[0.95rem] text-honey-200">{product.summary}</p>}
        {keySpecs.length > 0 && (
          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden border border-walnut-600 bg-walnut-600 text-sm">
            {keySpecs.map((s) => (
              <div key={s.label} className="bg-walnut-800 px-2.5 py-2">
                <dt className="flex items-center gap-1.5 whitespace-nowrap text-[max(0.8rem,12.5px)] font-semibold text-honey-200">
                  <SpecIcon label={s.label} className="h-3.5 w-3.5 shrink-0 text-honey-400 max-[430px]:hidden" />
                  {s.label}
                </dt>
                <dd className="mt-0.5 text-cream-50">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-honey-400">
          Sizes and details
          <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
