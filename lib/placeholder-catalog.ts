import type { Category } from "./types";

/**
 * Category structure used while Supabase is not configured. It mirrors
 * supabase/seed.sql. Descriptions explain each panel type in general terms and
 * make no claim about grades, sizes or test standards. There are no sample
 * products: category pages invite an availability request instead.
 */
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
    name: "Marine & Water Resistant Plywood",
    slug: "marine-plywood",
    description:
      "Plywood with moisture resistant bonding for kitchens, bathrooms and other humid areas. Ask us which grade suits your job.",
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
