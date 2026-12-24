import type { MetadataRoute } from "next";
import { getCatalog, productHref } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { categories } = await getCatalog();

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/products"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.2 },
  ];

  return [
    ...pages,
    ...categories.map((c) => ({
      url: absoluteUrl(`/products/${c.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...categories.flatMap((c) =>
      c.products.map((p) => ({
        url: absoluteUrl(productHref(c.slug, p.slug)),
        changeFrequency: "monthly" as const,
        priority: 0.7,
        ...(p.images[0] ? { images: [p.images[0]] } : {}),
      })),
    ),
  ];
}
