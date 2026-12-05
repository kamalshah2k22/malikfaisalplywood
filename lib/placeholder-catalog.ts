import type { Category, Product } from "./types";

/**
 * PREVIEW-ONLY catalogue, used when Supabase is not configured yet so the
 * site can be reviewed end-to-end. It mirrors supabase/seed.sql.
 *
 * - Category names are a provisional industry-standard structure, NOT the
 *   confirmed product line of Malik Faisal Plywood.
 * - Descriptions explain what each panel type is in general terms; they make
 *   no claim about this business's grades, sizes or quality.
 * - Every specification value is "To be confirmed" on purpose.
 */
export const PENDING = "To be confirmed";

export const placeholderCategories: Category[] = [
  {
    id: "ph-commercial",
    name: "Commercial Plywood",
    slug: "commercial-plywood",
    description:
      "General-purpose plywood for interior furniture, cabinetry, partitions and panelling, where the panel will be laminated, veneered or painted.",
    image_url: null,
    sort_order: 10,
  },
  {
    id: "ph-shuttering",
    name: "Shuttering Plywood",
    slug: "shuttering-plywood",
    description:
      "Construction-grade panels used as formwork for casting concrete slabs, columns and walls on site.",
    image_url: null,
    sort_order: 20,
  },
  {
    id: "ph-marine",
    name: "Waterproof & Marine Plywood",
    slug: "marine-plywood",
    description:
      "Plywood bonded for exposure to water and humidity — for kitchens, bathrooms, exterior joinery and other wet areas.",
    image_url: null,
    sort_order: 30,
  },
  {
    id: "ph-flexible",
    name: "Flexible Plywood",
    slug: "flexible-plywood",
    description:
      "Thin, bendable plywood for curved furniture, columns, counters and architectural details.",
    image_url: null,
    sort_order: 40,
  },
  {
    id: "ph-block",
    name: "Block Board & Particle Board",
    slug: "block-board",
    description:
      "Solid-core and particle-core boards for doors, shelving, tables and long-span furniture components.",
    image_url: null,
    sort_order: 50,
  },
  {
    id: "ph-veneers",
    name: "Veneers",
    slug: "veneers",
    description:
      "Thin decorative wood sheets for finishing furniture, doors and wall panelling with a natural grain surface.",
    image_url: null,
    sort_order: 60,
  },
];

const pendingSpecs = [
  { label: "Thickness", value: PENDING },
  { label: "Sheet size", value: PENDING },
  { label: "Grade", value: PENDING },
  { label: "Bonding / glue type", value: PENDING },
  { label: "Core", value: PENDING },
  { label: "Face", value: PENDING },
];

export const placeholderProducts: Product[] = placeholderCategories.map((c, i) => ({
  id: `ph-product-${c.slug}`,
  category_id: c.id,
  name: `${c.name} — sample listing`,
  slug: `${c.slug}-sample`,
  summary: "Placeholder listing. Real grades, sizes and specifications will be added once confirmed.",
  description: null,
  specifications: pendingSpecs,
  finish_options: [],
  applications: [],
  images: [],
  is_featured: i < 4,
  status: "published",
  sort_order: 0,
}));
