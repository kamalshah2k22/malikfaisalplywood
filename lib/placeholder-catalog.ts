import type { Category } from "./types";

/**
 * Category structure used while Supabase is not configured. It mirrors
 * supabase/seed.sql. Descriptions explain each panel type in general terms and
 * make no claim about grades, sizes or test standards. Product types
 * are in starter-products.ts.
 */
export const placeholderCategories: Category[] = [
  {
    id: "ph-commercial",
    name: "Commercial Plywood",
    slug: "commercial-plywood",
    description:
      "Everyday plywood for furniture, cabinets and wall panels in dry rooms. Cover it with laminate, veneer or paint.",
    image_url: null,
    sort_order: 10,
  },
  {
    id: "ph-shuttering",
    name: "Shuttering Plywood",
    slug: "shuttering-plywood",
    description:
      "Strong boards that hold wet concrete in place for roofs, slabs, pillars and walls.",
    image_url: null,
    sort_order: 20,
  },
  {
    id: "ph-marine",
    name: "Marine & Water Resistant Plywood",
    slug: "marine-plywood",
    description:
      "Plywood with water resistant glue for kitchens, bathrooms and damp rooms. Ask us which type suits your work.",
    image_url: null,
    sort_order: 30,
  },
  {
    id: "ph-flexible",
    name: "Flexible Plywood",
    slug: "flexible-plywood",
    description:
      "Thin plywood that bends, for curved furniture, round pillars and counters.",
    image_url: null,
    sort_order: 40,
  },
  {
    id: "ph-block",
    name: "Block Board & Particle Board",
    slug: "block-board",
    description:
      "Flat boards for doors, shelves, tables and large furniture in dry rooms.",
    image_url: null,
    sort_order: 50,
  },
  {
    id: "ph-veneers",
    name: "Veneers",
    slug: "veneers",
    description:
      "Thin sheets of real wood that give furniture, doors and walls a natural look.",
    image_url: null,
    sort_order: 60,
  },
];
