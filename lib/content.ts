/**
 * Editorial copy for Home and About.
 *
 * Rules (see PROJECT_STATE.md):
 * - Empty arrays / null = awaiting the business owner. The UI hides the
 *   section instead of inventing content.
 * - `gradeGuide` is general industry knowledge about plywood bonding grades,
 *   not a claim about which grades this business stocks.
 */

export const home = {
  heroTitle: "Plywood and panels, chosen for the work they have to do.",
  heroIntro:
    "We manufacture and supply plywood and engineered wood panels in Islamabad. Tell us what you are building and we will help you choose the right board.",
  /** Confirmed differentiators only (e.g. own factory, in-house pressing, delivery coverage). */
  whyChooseUs: [
    {
      title: "We make and supply",
      body: "We manufacture plywood as well as supply it, so you can ask us how a board is built, not only what it costs.",
    },
    {
      title: "Boards and hardware together",
      body: "Plywood, engineered boards and hardware from one store.",
    },
    {
      title: "Advice before you buy",
      body: "Tell us the job and we will suggest a board, a grade and a thickness.",
    },
    {
      title: "A store you can visit",
      body: "Come to Shop 1, Block 94, I&T Centre, G-9/1, Islamabad and talk through your job with us.",
    },
  ] as { title: string; body: string }[],
};

export const gradeGuide = [
  {
    code: "MR",
    name: "Moisture resistant",
    exposure: 1,
    use: "Dry interiors such as wardrobes, beds, shelving, wall panelling and office furniture.",
    avoid: "Areas that get wet or stay damp.",
  },
  {
    code: "BWR",
    name: "Boiling water resistant",
    exposure: 2,
    use: "Kitchens, bathroom vanities and other humid interiors with occasional splashing.",
    avoid: "Permanent outdoor exposure or immersion.",
  },
  {
    code: "BWP",
    name: "Boiling water proof",
    exposure: 3,
    use: "Wet areas and joinery where contact with water is regular. Edges still need sealing.",
    avoid: "Dry rooms where a lower grade would do the job for less.",
  },
] as const;

export const inquirySteps = [
  {
    title: "Tell us the job",
    body: "Where the board will be used, the thickness and sheet size you need, and the quantity.",
  },
  {
    title: "Get the right specification",
    body: "We reply with suitable grades and options for that application.",
  },
  {
    title: "Confirm and arrange supply",
    body: "Agree the quotation, then how you will receive the order.",
  },
];

export const about = {
  /** Real company history, in the owner's words. Paragraphs. */
  story: [] as string[],
  /** Only confirmed facts, e.g. { label: "Established", value: "19xx" }. */
  facts: [] as { label: string; value: string }[],
  vision: null as string | null,
  mission: null as string | null,
  values: [] as { title: string; body: string }[],
  /** Only real, verifiable certifications. Empty → section hidden. */
  certifications: [] as { name: string; issuer?: string; detail?: string }[],
};

/** Hero film. Add the files to public/video, then set `ready` to true. See docs/hero-video.md. */
export const heroVideo = {
  ready: true as boolean,
  desktop: { webm: "/video/hero-1080.webm", mp4: "/video/hero-1080.mp4" },
  mobile: { webm: "/video/hero-mobile.webm", mp4: "/video/hero-mobile.mp4" },
};

/**
 * "What are you building?" helper. General trade guidance, not a statement of
 * stock. `category` is a category slug.
 */
export const buildUses = [
  {
    id: "kitchen",
    label: "Kitchen",
    use: "Kitchen cabinets",
    category: "marine-plywood",
    grade: "BWR, or BWP near the sink",
    thickness: "16 to 18 mm for cabinets, about 6 mm for backs",
    note: "Seal every cut edge, especially around the sink and dishwasher.",
  },
  {
    id: "bathroom",
    label: "Bathroom vanity",
    use: "Bathroom vanity",
    category: "marine-plywood",
    grade: "BWP",
    thickness: "16 to 18 mm",
    note: "Keep the base off the floor and seal all edges.",
  },
  {
    id: "wardrobe",
    label: "Wardrobe",
    use: "Wardrobe",
    category: "commercial-plywood",
    grade: "MR",
    thickness: "16 to 18 mm for the body, about 6 mm for backs",
    note: "If the wall behind it is damp, treat the wall first or step up to BWR.",
  },
  {
    id: "doors",
    label: "Doors",
    use: "Doors",
    category: "block-board",
    grade: "MR indoors, BWR for bathroom doors",
    thickness: "25 to 35 mm, depending on the door",
    note: "Tell us the door height and width, and how it will be finished.",
  },
  {
    id: "formwork",
    label: "Concrete formwork",
    use: "Concrete formwork",
    category: "shuttering-plywood",
    grade: "Shuttering grade with water resistant bonding",
    thickness: "12 to 18 mm, depending on the load",
    note: "Your engineer or contractor should confirm the thickness and support spacing.",
  },
  {
    id: "curved",
    label: "Curved furniture",
    use: "Curved furniture",
    category: "flexible-plywood",
    grade: "MR for dry interiors",
    thickness: "Thin sheets, glued in layers to reach the strength you need",
    note: "Tell us the radius of the curve and which way it bends.",
  },
  {
    id: "exterior",
    label: "Exterior work",
    use: "Exterior work",
    category: "marine-plywood",
    grade: "BWP",
    thickness: "18 mm or more for most panels",
    note: "All wood outdoors needs sealing, a good finish and regular upkeep.",
  },
] as const;

/** General guidance per category slug. Categories without an entry simply omit the section. */
export const categoryGuides: Record<string, { uses: string[]; tips: string[] }> = {
  "commercial-plywood": {
    uses: ["Wardrobes and shelving", "Beds and office furniture", "Partitions and wall panelling", "A base for laminate, veneer or paint"],
    tips: ["Use it in dry rooms only.", "Finish both faces so the panel stays flat."],
  },
  "shuttering-plywood": {
    uses: ["Slabs and beams", "Columns and walls", "Foundations and retaining walls"],
    tips: ["Coat the face with release agent before each pour.", "Clean the panels and seal cut edges before reusing them."],
  },
  "marine-plywood": {
    uses: ["Kitchen cabinets", "Bathroom vanities", "Laundry and utility areas", "Joinery in humid rooms"],
    tips: ["Seal every cut edge. Water gets in at the edges first.", "No plywood should be left standing in water."],
  },
  "flexible-plywood": {
    uses: ["Curved counters and reception desks", "Rounded columns", "Arches and curved wall panels"],
    tips: ["Check the bending direction before you order.", "Glue sheets in layers over a former for strength."],
  },
  "block-board": {
    uses: ["Doors and partitions", "Long shelves and table tops", "Cabinets in dry rooms"],
    tips: ["Cover the edges with solid wood or edge banding.", "Use screws made for particle board, and keep it dry."],
  },
  veneers: {
    uses: ["Furniture and cabinet faces", "Doors", "Feature walls and panelling"],
    tips: ["Order enough for the whole job at once so the grain and colour match.", "Keep sheets out of direct sun until they are finished."],
  },
};

/** Close-ups of the 3D model house used in the hero film. Illustrations, not product photos. */
export const categoryImages: Record<string, string> = {
  "commercial-plywood": "/images/category-commercial.webp",
  "shuttering-plywood": "/images/category-shuttering.webp",
  "marine-plywood": "/images/category-marine.webp",
  "flexible-plywood": "/images/category-flexible.webp",
  "block-board": "/images/category-block-board.webp",
  veneers: "/images/category-veneers.webp",
};

export const storageTips = [
  "Store boards flat, raised off the floor and under cover.",
  "Let boards settle in the room for a day or two before cutting.",
];

export const faqs = [
  {
    q: "What should I send to get a quotation?",
    a: "Tell us what you are building, the thickness and sheet size, how many sheets you need and your city. If you are not sure, send a photo or a drawing on WhatsApp and we will help you choose.",
  },
  {
    q: "Why are there no prices on the website?",
    a: "Prices change with the type, grade, thickness and quantity. Message us for the current price.",
  },
  {
    q: "What size is a plywood sheet?",
    a: "The most common sheet is 8 x 4 feet. Other sizes depend on the product, so ask us what is available now.",
  },
  {
    q: "Which plywood should I use in a kitchen?",
    a: "Choose a moisture resistant grade such as BWR, or BWP close to the sink. Sealing the cut edges matters as much as the grade.",
  },
  {
    q: "Is any plywood fully waterproof?",
    a: "Some glues resist water very well, but the wood itself still takes in moisture. Every board needs sealed edges and a good finish in wet areas.",
  },
  {
    q: "Do you sell hardware as well?",
    a: "Yes, we are a plywood and hardware store. Send us your list on WhatsApp and we will tell you what we have.",
  },
];
