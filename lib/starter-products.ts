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
    summary: "The everyday board for furniture and interiors in dry rooms.",
    description:
      "Thin layers of wood are glued with the grain of each layer crossing the next. That keeps the sheet flat and strong in both directions, and helps it hold screws well.\n\nMR means moisture resistant. It copes with normal indoor humidity, but it is not made for kitchens near the sink, bathrooms or outdoor use.",
    thickness: "6, 9, 12 and 18 mm",
    moisture: "Dry rooms only",
    surface: "Sanded wood face, ready for a finish",
    finish: ["Laminate", "Veneer", "Paint", "Polish"],
    uses: ["Wardrobes and shelving", "Beds and side tables", "Office furniture", "Partitions and wall panelling"],
    featured: true,
  },
  {
    slug: "backing-plywood",
    category_id: "ph-commercial",
    name: "Thin Backing Plywood",
    summary: "Light sheets for cabinet backs, drawer bottoms and panelling.",
    description:
      "Thin plywood closes the back of a cabinet and keeps the frame square without adding much weight.\n\nIt is a covering board, so it needs a frame or battens behind it. For a cabinet on a damp wall, ask us for a moisture resistant option.",
    thickness: "3 to 6 mm",
    moisture: "Dry rooms only",
    surface: "Smooth wood face",
    finish: ["Laminate", "Veneer", "Paint"],
    uses: ["Wardrobe and cabinet backs", "Drawer bottoms", "Light wall and ceiling panels", "Templates and packing"],
  },
  {
    slug: "film-faced-shuttering-plywood",
    category_id: "ph-shuttering",
    name: "Film Faced Shuttering Plywood",
    summary: "Formwork panels with a smooth coated face for a cleaner concrete finish.",
    description:
      "A resin film is pressed onto both faces. Concrete releases from it more easily, and the finished surface is smoother than with a bare board.\n\nHow many pours you get depends on the film, the core and the care on site. Coat the face with release agent, seal cut edges and stack the panels flat after each use.",
    thickness: "12, 15 and 18 mm",
    moisture: "Wet site use, with edges sealed",
    surface: "Smooth resin film on both faces",
    finish: ["Film faced"],
    uses: ["Slabs and beams", "Columns and walls", "Fair faced concrete", "Repeated pours"],
    featured: true,
  },
  {
    slug: "plain-shuttering-plywood",
    category_id: "ph-shuttering",
    name: "Plain Shuttering Plywood",
    summary: "Uncoated formwork panels for general concrete work.",
    description:
      "A practical choice where the concrete will be plastered or covered, so a very smooth face is not needed.\n\nThe bare face takes in more water than a film faced panel. Use release agent before every pour and clean the panels soon after they come off.",
    thickness: "12 and 18 mm",
    moisture: "Wet site use, for fewer pours",
    surface: "Bare wood face",
    finish: ["Uncoated"],
    uses: ["Foundations", "Slabs that will be plastered", "Retaining walls", "Short runs of formwork"],
  },
  {
    slug: "bwr-kitchen-plywood",
    category_id: "ph-marine",
    name: "BWR Kitchen Plywood",
    summary: "For kitchens and humid rooms with the occasional splash.",
    description:
      "BWR means boiling water resistant. The glue between the layers stands up to steam and splashes better than MR grade.\n\nThe wood itself can still take in water, so seal every cut edge and cover both faces. Close to the sink, consider BWP.",
    thickness: "6, 12, 16 and 18 mm",
    moisture: "Humid rooms and splashes",
    surface: "Sanded wood face, ready for a finish",
    finish: ["Laminate", "Veneer", "Paint"],
    uses: ["Kitchen cabinets", "Bathroom door frames and panels", "Laundry units", "Furniture in humid rooms"],
    featured: true,
  },
  {
    slug: "bwp-marine-plywood",
    category_id: "ph-marine",
    name: "BWP Marine Plywood",
    summary: "For places that meet water often, such as sink units and vanities.",
    description:
      "BWP means boiling water proof. It describes the glue, which is the strongest of the three common grades against water.\n\nNo wood board is fully waterproof. Seal the edges, keep the base off the floor and use a good finish. Tell us where it will go, because a lower grade may do the job for less.",
    thickness: "6, 12, 18 and 25 mm",
    moisture: "Regular contact with water, sealed",
    surface: "Sanded wood face, ready for a finish",
    finish: ["Laminate", "Veneer", "Exterior paint", "Polish"],
    uses: ["Sink units", "Bathroom vanities", "Covered outdoor joinery", "Shop counters in wet areas"],
  },
  {
    slug: "flexible-plywood-long-bend",
    category_id: "ph-flexible",
    name: "Flexible Plywood, Long Bend",
    summary: "Curves along its length, for counters and long rounded fronts.",
    description:
      "The layers are arranged so the sheet bends along its 8 foot side. It wraps around a frame by hand and becomes stiff once two or more sheets are glued together.\n\nTell us the radius of your curve. Thinner sheets take tighter curves.",
    thickness: "3, 5 and 8 mm",
    moisture: "Dry rooms only",
    surface: "Open grain face, to be covered",
    finish: ["Laminate", "Veneer", "Paint"],
    uses: ["Reception desks", "Curved bar and shop counters", "Rounded cabinet fronts", "Wave shaped wall panels"],
  },
  {
    slug: "flexible-plywood-short-bend",
    category_id: "ph-flexible",
    name: "Flexible Plywood, Short Bend",
    summary: "Curves across its width, for columns and tall rounded shapes.",
    description:
      "The sheet bends along its 4 foot side, so it can stand at its full height around a column or a tall curved panel.\n\nCheck the bending direction before you order, because the two types are not interchangeable.",
    thickness: "3, 5 and 8 mm",
    moisture: "Dry rooms only",
    surface: "Open grain face, to be covered",
    finish: ["Laminate", "Veneer", "Paint"],
    uses: ["Column cladding", "Arches", "Rounded corners on tall units", "Curved partitions"],
  },
  {
    slug: "block-board",
    category_id: "ph-block",
    name: "Block Board",
    summary: "A solid strip core that stays straight over long spans.",
    description:
      "Strips of solid wood are placed side by side and covered with veneer on both faces. The result is lighter than plywood of the same thickness and resists sagging along its length.\n\nLay the strips in the direction of the span. Cover the edges with solid wood or edge banding.",
    thickness: "18, 19 and 25 mm",
    moisture: "Dry rooms only",
    surface: "Veneer face over a solid strip core",
    finish: ["Laminate", "Veneer", "Paint", "Polish"],
    uses: ["Doors", "Long shelves", "Table tops", "Tall wardrobe shutters"],
  },
  {
    slug: "particle-board",
    category_id: "ph-block",
    name: "Particle Board",
    summary: "An economical flat board for laminated furniture in dry rooms.",
    description:
      "Wood particles are pressed with resin into a smooth, even sheet. It takes laminate well and costs less than plywood.\n\nIt swells if water gets in and does not hold screws as firmly as plywood. Keep it dry, band every edge and use the right fittings.",
    thickness: "12, 16 and 18 mm",
    moisture: "Dry rooms only",
    surface: "Smooth pressed face",
    finish: ["Laminate", "Melamine", "Veneer"],
    uses: ["Office desks", "Shelving with close supports", "Display units", "Budget cabinets"],
  },
  {
    slug: "natural-wood-veneer",
    category_id: "ph-veneers",
    name: "Natural Wood Veneer",
    summary: "Thin slices of real wood that give a plain board a natural face.",
    description:
      "Veneer lets you have the look of solid timber on a stable board. Each sheet is cut from a real log, so grain and colour vary.\n\nChoose all the sheets for one room together and view them in daylight. Ask us which species we can show you.",
    thickness: "About 0.5 mm",
    sheet: "Varies with the species",
    moisture: "Depends on the board and finish",
    surface: "Natural wood grain",
    finish: ["Clear polish", "Stain", "Matt lacquer"],
    uses: ["Feature walls", "Wardrobe and door faces", "Table tops", "Reception panelling"],
    featured: true,
  },
  {
    slug: "veneer-faced-plywood",
    category_id: "ph-veneers",
    name: "Veneer Faced Plywood",
    summary: "Plywood with a decorative wood face already pressed on.",
    description:
      "The decorative veneer is bonded to the board before you buy it, which saves a step in the workshop.\n\nThe face layer is thin, so sand it lightly and by hand near the edges. Tell us if one face or both will be seen.",
    thickness: "4, 6 and 18 mm",
    moisture: "Dry rooms only",
    surface: "Decorative wood veneer",
    finish: ["Clear polish", "Stain", "Matt lacquer"],
    uses: ["Wall panelling", "Wardrobe shutters", "Headboards", "Office cabins"],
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
  images: [`/images/products/${s.slug}.webp`],
  is_featured: !!s.featured,
  is_general: true,
  status: "published",
  sort_order: (i + 1) * 10,
}));
