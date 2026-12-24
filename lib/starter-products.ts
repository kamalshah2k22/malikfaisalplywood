import type { Product } from "./types";

/**
 * Product types shown until the owner's own list is in the admin panel.
 *
 * Every entry describes a standard type of board in general trade terms. The
 * sizes are common market sizes, not a statement of stock, and each page says
 * so (`is_general`). No brands, prices, test standards or stock levels here.
 * Pictures are 3D illustrations (source in docs/hero-film).
 */
type Starter = {
  slug: string;
  category_id: string;
  name: string;
  summary: string;
  description: string;
  thickness: string;
  moisture: string;
  surface: string;
  finish: string[];
  uses: string[];
  sheet?: string;
  featured?: boolean;
};

const starters: Starter[] = [
  {
    slug: "mr-commercial-plywood",
    category_id: "ph-commercial",
    name: "MR Grade Commercial Plywood",
    summary: "The everyday board for furniture in dry rooms.",
    description:
      "It is made of thin layers of wood glued together, each one turned across the last. This keeps the sheet flat and strong, and it holds screws well.\n\nMR means moisture resistant. It is good for normal rooms. Do not use it near the sink, in bathrooms or outside.",
    thickness: "6, 9, 12 and 18 mm",
    moisture: "Dry rooms only",
    surface: "Smooth wood, ready for paint or laminate",
    finish: ["Laminate", "Veneer", "Paint", "Polish"],
    uses: ["Wardrobes and shelves", "Beds and side tables", "Office furniture", "Room dividers and wall panels"],
    featured: true,
  },
  {
    slug: "backing-plywood",
    category_id: "ph-commercial",
    name: "Thin Backing Plywood",
    summary: "Light sheets for the back of cabinets, drawers and wall panels.",
    description:
      "Thin plywood closes the back of a cabinet and keeps it straight, without much extra weight.\n\nIt is only a cover, so it needs a frame behind it. If the wall is damp, ask us for a water resistant board.",
    thickness: "3 to 6 mm",
    moisture: "Dry rooms only",
    surface: "Smooth wood",
    finish: ["Laminate", "Veneer", "Paint"],
    uses: ["Wardrobe and cabinet backs", "Drawer bottoms", "Light wall and ceiling panels", "Packing"],
  },
  {
    slug: "film-faced-shuttering-plywood",
    category_id: "ph-shuttering",
    name: "Film Faced Shuttering Plywood",
    summary: "Shuttering boards with a smooth coating, for cleaner concrete.",
    description:
      "Both sides have a smooth, hard coating called film. The board comes off the concrete easily, and the concrete looks smoother.\n\nHow many times you can use it depends on the board and how you look after it. Use shuttering oil, seal the cut edges and keep the boards flat after each use.",
    thickness: "12, 15 and 18 mm",
    moisture: "Wet concrete work, edges sealed",
    surface: "Smooth film on both sides",
    finish: ["Film faced"],
    uses: ["Roofs, slabs and beams", "Pillars and walls", "Smooth concrete without plaster", "Work that repeats many times"],
    featured: true,
  },
  {
    slug: "plain-shuttering-plywood",
    category_id: "ph-shuttering",
    name: "Plain Shuttering Plywood",
    summary: "Shuttering boards without a coating, for normal concrete work.",
    description:
      "A good choice when you will plaster the concrete later, so it does not need to be very smooth.\n\nIt takes in more water than a film faced board. Use shuttering oil every time, and clean the boards soon after you remove them.",
    thickness: "12 and 18 mm",
    moisture: "Wet concrete work, fewer uses",
    surface: "Plain wood",
    finish: ["No coating"],
    uses: ["Foundations", "Slabs that will be plastered", "Boundary and support walls", "Small shuttering jobs"],
  },
  {
    slug: "bwr-kitchen-plywood",
    category_id: "ph-marine",
    name: "BWR Kitchen Plywood",
    summary: "For kitchens and damp rooms where water splashes sometimes.",
    description:
      "BWR means boiling water resistant. The glue between the layers handles steam and splashes better than MR plywood.\n\nThe wood can still take in water, so seal every cut edge and cover both sides. Near the sink, BWP is safer.",
    thickness: "6, 12, 16 and 18 mm",
    moisture: "Damp rooms and splashes",
    surface: "Smooth wood, ready for paint or laminate",
    finish: ["Laminate", "Veneer", "Paint"],
    uses: ["Kitchen cabinets", "Bathroom door frames and panels", "Laundry cabinets", "Furniture in damp rooms"],
    featured: true,
  },
  {
    slug: "bwp-marine-plywood",
    category_id: "ph-marine",
    name: "BWP Marine Plywood",
    summary: "For places that get wet often, such as under the sink.",
    description:
      "BWP means boiling water proof. This is about the glue. It is the strongest against water of the three common types.\n\nNo wood board is fully waterproof. Seal the edges, keep the bottom above the floor and use good paint, polish or laminate. Tell us where you will use it, because a cheaper type may be enough.",
    thickness: "6, 12, 18 and 25 mm",
    moisture: "Gets wet often, edges sealed",
    surface: "Smooth wood, ready for paint or laminate",
    finish: ["Laminate", "Veneer", "Outdoor paint", "Polish"],
    uses: ["Cabinets under the sink", "Bathroom cabinets", "Outdoor work under a roof", "Shop counters in wet places"],
  },
  {
    slug: "flexible-plywood-long-bend",
    category_id: "ph-flexible",
    name: "Flexible Plywood, Long Bend",
    summary: "Bends along its long side, for counters and long curved fronts.",
    description:
      "This sheet bends along its 8 foot side. You can bend it around a frame by hand. It becomes hard when two or more sheets are glued together.\n\nSend us the size of your curve. Thinner sheets bend more.",
    thickness: "3, 5 and 8 mm",
    moisture: "Dry rooms only",
    surface: "Plain wood, to be covered",
    finish: ["Laminate", "Veneer", "Paint"],
    uses: ["Reception desks", "Curved shop counters", "Curved cabinet fronts", "Wave shaped wall panels"],
  },
  {
    slug: "flexible-plywood-short-bend",
    category_id: "ph-flexible",
    name: "Flexible Plywood, Short Bend",
    summary: "Bends along its short side, for pillars and tall round shapes.",
    description:
      "This sheet bends along its 4 foot side, so it can stand at full height around a pillar or a tall curved panel.\n\nCheck which way you need it to bend before you order. The long bend sheet cannot do the same work.",
    thickness: "3, 5 and 8 mm",
    moisture: "Dry rooms only",
    surface: "Plain wood, to be covered",
    finish: ["Laminate", "Veneer", "Paint"],
    uses: ["Covering round pillars", "Arches", "Round corners on tall cabinets", "Curved room dividers"],
  },
  {
    slug: "block-board",
    category_id: "ph-block",
    name: "Block Board",
    summary: "Solid wood strips inside, so long pieces stay straight.",
    description:
      "Strips of solid wood are placed side by side and covered with thin wood on both sides. It is usually lighter than plywood of the same thickness, and long shelves bend less.\n\nKeep the strips running along the length of the shelf or door. Cover the edges with solid wood or edge tape.",
    thickness: "18, 19 and 25 mm",
    moisture: "Dry rooms only",
    surface: "Thin wood face, solid strips inside",
    finish: ["Laminate", "Veneer", "Paint", "Polish"],
    uses: ["Doors", "Long shelves", "Table tops", "Tall wardrobe doors"],
  },
  {
    slug: "particle-board",
    category_id: "ph-block",
    name: "Particle Board",
    summary: "A low cost flat board for laminated furniture in dry rooms.",
    description:
      "Small pieces of wood are pressed with glue into a smooth, flat sheet. It is good for laminate and costs less than plywood.\n\nIt swells if water gets in, and it does not hold screws as well as plywood. Keep it dry and cover every edge with tape.",
    thickness: "12, 16 and 18 mm",
    moisture: "Dry rooms only",
    surface: "Smooth and flat",
    finish: ["Laminate", "Melamine", "Veneer"],
    uses: ["Office desks", "Short shelves", "Display units", "Low cost cabinets"],
  },
  {
    slug: "natural-wood-veneer",
    category_id: "ph-veneers",
    name: "Natural Wood Veneer",
    summary: "Thin sheets of real wood that make a plain board look natural.",
    description:
      "Veneer gives you the look of solid wood on a normal board. Each sheet is cut from a real tree, so the lines and colour are never exactly the same.\n\nChoose all the sheets for one room together, and look at them in daylight. Ask us which types of wood we can show you.",
    thickness: "About 0.5 mm",
    sheet: "Depends on the wood",
    moisture: "Depends on the board under it",
    surface: "Natural wood lines",
    finish: ["Clear polish", "Colour polish", "Matt lacquer"],
    uses: ["Decorative walls", "Front of wardrobes and doors", "Table tops", "Reception areas"],
    featured: true,
  },
  {
    slug: "veneer-faced-plywood",
    category_id: "ph-veneers",
    name: "Veneer Faced Plywood",
    summary: "Plywood with a beautiful wood face already on it.",
    description:
      "The decorative wood is already glued to the board, so your carpenter has less work to do.\n\nThe top layer is thin, so rub it lightly with sandpaper, by hand near the edges. Tell us if one side or both sides will be seen.",
    thickness: "4, 6 and 18 mm",
    moisture: "Dry rooms only",
    surface: "Decorative wood face",
    finish: ["Clear polish", "Colour polish", "Matt lacquer"],
    uses: ["Wall panels", "Wardrobe doors", "Bed headboards", "Office cabins"],
  },
];

export const starterProducts: Product[] = starters.map((s, i) => ({
  id: `ph-${s.slug}`,
  category_id: s.category_id,
  name: s.name,
  slug: s.slug,
  summary: s.summary,
  description: s.description,
  specifications: [
    { label: "Common thickness", value: s.thickness },
    { label: "Common sheet", value: s.sheet ?? "8 x 4 feet" },
    { label: "Moisture", value: s.moisture },
    { label: "Surface", value: s.surface },
  ],
  finish_options: s.finish,
  applications: s.uses,
  images: ["", "-edge", "-surface", "-sheets"].map((view) => `/images/products/${s.slug}${view}.webp`),
  is_featured: !!s.featured,
  is_general: true,
  status: "published",
  sort_order: (i + 1) * 10,
}));
