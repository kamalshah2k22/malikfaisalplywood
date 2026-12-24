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
  heroTitle: { start: "Plywood And Panels,", accent: "Chosen For The Work", end: "They Have To Do." },
  /** Quick links along the bottom of the hero on laptops and desktops. */
  heroLinks: [
    { icon: "furniture", label: "Furniture", note: "Commercial plywood", href: "/products/commercial-plywood" },
    { icon: "kitchen", label: "Kitchens", note: "Water resistant boards", href: "/products/marine-plywood" },
    { icon: "concrete", label: "Roofs and slabs", note: "Shuttering plywood", href: "/products/shuttering-plywood" },
    { icon: "curved", label: "Curved shapes", note: "Flexible plywood", href: "/products/flexible-plywood" },
  ],
  heroIntro:
    "We make and supply plywood and wood boards in Islamabad. Tell us what you are building and we will help you choose the right board.",
  /** Confirmed differentiators only (e.g. own factory, in-house pressing, delivery coverage). */
  whyChooseUs: [
    {
      title: "We make and supply",
      body: "We make plywood and also supply it. So you can ask us how a board is made, not only its price.",
    },
    {
      title: "Boards and hardware together",
      body: "Get your plywood, other wood boards and hardware from one store.",
    },
    {
      title: "Advice before you buy",
      body: "Tell us your work. We will suggest the right board and thickness.",
    },
    {
      title: "A store you can visit",
      body: "Come to Shop 1, Block 94, I&T Centre, G-9/1, Islamabad and talk to us about your work.",
    },
  ] as { title: string; body: string }[],
};

export const gradeGuide = [
  {
    code: "MR",
    name: "Moisture resistant",
    exposure: 1,
    use: "Dry rooms. Good for wardrobes, beds, shelves, wall panels and office furniture.",
    avoid: "Places that get wet or stay damp.",
  },
  {
    code: "BWR",
    name: "Boiling water resistant",
    exposure: 2,
    use: "Kitchens, bathroom cabinets and rooms where water splashes sometimes.",
    avoid: "Open places with rain, or standing in water.",
  },
  {
    code: "BWP",
    name: "Boiling water proof",
    exposure: 3,
    use: "Places that get wet often, such as under the sink. The edges must still be sealed.",
    avoid: "Dry rooms. A cheaper grade is enough there.",
  },
] as const;

export const inquirySteps = [
  {
    title: "Tell us your work",
    body: "Where you will use the board, the thickness, the sheet size and how many sheets.",
  },
  {
    title: "Get our advice",
    body: "We reply with the boards that suit your work, and the price.",
  },
  {
    title: "Confirm your order",
    body: "Agree the price with us, and how you will get your boards.",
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
    grade: "BWR. Use BWP near the sink",
    thickness: "16 to 18 mm for cabinets, about 6 mm for the back",
    note: "Seal every cut edge so water cannot get in, mainly around the sink.",
  },
  {
    id: "bathroom",
    label: "Bathroom cabinet",
    use: "Bathroom cabinet",
    category: "marine-plywood",
    grade: "BWP",
    thickness: "16 to 18 mm",
    note: "Keep the bottom above the floor and seal all edges.",
  },
  {
    id: "wardrobe",
    label: "Wardrobe",
    use: "Wardrobe",
    category: "commercial-plywood",
    grade: "MR",
    thickness: "16 to 18 mm for the body, about 6 mm for the back",
    note: "If the wall behind it is damp, repair the wall first or use BWR.",
  },
  {
    id: "doors",
    label: "Doors",
    use: "Doors",
    category: "block-board",
    grade: "MR for rooms, BWR for bathroom doors",
    thickness: "25 to 35 mm, depending on the door",
    note: "Tell us the height and width of the door, and if you want paint, polish or laminate.",
  },
  {
    id: "formwork",
    label: "Shuttering",
    use: "Shuttering for concrete",
    category: "shuttering-plywood",
    grade: "Shuttering plywood with water resistant glue",
    thickness: "12 to 18 mm, depending on the weight",
    note: "Ask your engineer or contractor to confirm the thickness and the supports.",
  },
  {
    id: "curved",
    label: "Curved furniture",
    use: "Curved furniture",
    category: "flexible-plywood",
    grade: "MR for dry rooms",
    thickness: "Thin sheets, glued together in layers to make them strong",
    note: "Send us a photo or drawing of the curve, with its size.",
  },
  {
    id: "exterior",
    label: "Outdoor work",
    use: "Outdoor work",
    category: "marine-plywood",
    grade: "BWP",
    thickness: "18 mm or more for most work",
    note: "All wood kept outside needs sealing, good paint or polish, and regular care.",
  },
] as const;

/** General guidance per category slug. Categories without an entry simply omit the section. */
export const categoryGuides: Record<string, { uses: string[]; tips: string[] }> = {
  "commercial-plywood": {
    uses: ["Wardrobes and shelves", "Beds and office furniture", "Room dividers and wall panels", "A base for laminate, veneer or paint"],
    tips: ["Use it in dry rooms only.", "Cover both sides so the board stays flat."],
  },
  "shuttering-plywood": {
    uses: ["Roofs, slabs and beams", "Pillars and walls", "Foundations"],
    tips: ["Put shuttering oil on the board before each use.", "Clean the boards and seal the cut edges before you use them again."],
  },
  "marine-plywood": {
    uses: ["Kitchen cabinets", "Bathroom cabinets", "Laundry areas", "Woodwork in damp rooms"],
    tips: ["Seal every cut edge. Water gets in at the edges first.", "Never leave any plywood standing in water."],
  },
  "flexible-plywood": {
    uses: ["Curved counters and reception desks", "Round pillars", "Arches and curved wall panels"],
    tips: ["Check which way the sheet bends before you order.", "Glue two or more sheets together to make it strong."],
  },
  "block-board": {
    uses: ["Doors and room dividers", "Long shelves and table tops", "Cabinets in dry rooms"],
    tips: ["Cover the edges with solid wood or edge tape.", "Use screws made for particle board, and keep it dry."],
  },
  veneers: {
    uses: ["Front of furniture and cabinets", "Doors", "Decorative walls"],
    tips: ["Buy all the sheets for one job together, so the colour and lines match.", "Keep the sheets away from direct sun until they are polished."],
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
  "Keep boards flat, above the floor and under a roof.",
  "Leave the boards in the room for a day or two before cutting.",
];

export const faqs = [
  {
    q: "What should I send to get a quotation?",
    a: "Tell us what you are building, the thickness and sheet size, how many sheets you need and your city. If you are not sure, send a photo or a drawing on WhatsApp and we will help you choose.",
  },
  {
    q: "Why are there no prices on the website?",
    a: "The price depends on the type, thickness and number of sheets, and it changes with time. Message us for today's price.",
  },
  {
    q: "What size is a plywood sheet?",
    a: "The most common sheet is 8 x 4 feet. Other sizes depend on the product, so ask us what is available now.",
  },
  {
    q: "Which plywood should I use in a kitchen?",
    a: "Choose BWR plywood, or BWP near the sink. Always seal the cut edges as well.",
  },
  {
    q: "Is any plywood fully waterproof?",
    a: "No. The glue can be very strong against water, but the wood itself still takes in some water. In wet places every board needs sealed edges and good paint, polish or laminate.",
  },
  {
    q: "Do you sell hardware as well?",
    a: "Yes, we are a plywood and hardware store. Send us your list on WhatsApp and we will tell you what we have.",
  },
];
