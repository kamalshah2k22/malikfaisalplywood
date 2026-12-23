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
  whyChooseUs: [] as { title: string; body: string }[],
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
