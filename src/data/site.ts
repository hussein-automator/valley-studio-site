export const BUSINESS = {
  name: "Valley Painting & Collision LLC",
  wordmark: "VALLEY // PAINTING & COLLISION",
  tagline: "Semi Professional Body Shop",
  phone: "(661) 834-7900",
  phoneHref: "tel:+16618347900",
  altPhone: "(661) 345-4045",
  altPhoneHref: "tel:+16613454045",
  address: "8534 Golden State Hwy, Bakersfield, CA 93308",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=8534+Golden+State+Hwy+Bakersfield+CA+93308",
};

/** 0 = Sunday. Closed days have null. Times are 24h local shop time. */
export const HOURS: { day: string; open: number | null; close: number | null }[] = [
  { day: "Sunday", open: null, close: null },
  { day: "Monday", open: 8, close: 16 },
  { day: "Tuesday", open: 8, close: 16 },
  { day: "Wednesday", open: 8, close: 16 },
  { day: "Thursday", open: 8, close: 16 },
  { day: "Friday", open: 8, close: 16 },
  { day: "Saturday", open: null, close: null },
];

export type ServiceCategory = "Collision" | "Paint" | "Detailing";

export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  summary: string;
  turnaround: string;
  steps: string[];
  included: string[];
  wide?: boolean;
}

export const SERVICES: Service[] = [
  {
    id: "collision-repair",
    title: "Collision Repair",
    category: "Collision",
    summary:
      "Structural and cosmetic repair for everything from a parking-lot tap to a highway impact — cars, pickups, and heavy-duty semi cabs.",
    turnaround: "3–10 business days depending on parts availability",
    wide: true,
    steps: [
      "Full teardown and hidden-damage inspection",
      "Digital measurement against factory specifications",
      "Panel repair or OEM-spec replacement",
      "Refinish, reassembly, and road-test verification",
    ],
    included: [
      "Written photo-documented damage report",
      "OEM or certified aftermarket parts, your choice",
      "Post-repair quality control checklist",
    ],
  },
  {
    id: "auto-painting",
    title: "Full & Partial Auto Painting",
    category: "Paint",
    summary:
      "Down-to-metal refinishing in a controlled downdraft booth. Single-stage, base/clear, and multi-stage pearls handled in-house.",
    turnaround: "5–14 business days for a full respray",
    wide: true,
    steps: [
      "Strip, sand, and degrease every panel",
      "Epoxy primer and block sanding for a dead-flat surface",
      "Sealed booth application of base and clear coat",
      "Cut, buff, and polish to a mirror finish",
    ],
    included: [
      "Jamb and edge coverage, not just visible surfaces",
      "Commercial fleet and semi cab capability",
      "Clear coat warranty against peel and delamination",
    ],
  },
  {
    id: "dent-scratch",
    title: "Dent & Scratch Removal",
    category: "Detailing",
    summary:
      "Door dings, shopping-cart creases, and key scratches corrected without disturbing surrounding factory paint.",
    turnaround: "Same day to 2 business days",
    steps: [
      "Depth assessment to choose paintless or refinish repair",
      "Paintless dent massage where the paint film is intact",
      "Spot fill, feather, and blend when the finish is broken",
      "Machine polish of the repaired zone",
    ],
    included: [
      "Paintless dent removal when possible",
      "Blend into adjacent panels for an invisible transition",
      "No-charge assessment before work begins",
    ],
  },
  {
    id: "frame-straightening",
    title: "Frame Straightening",
    category: "Collision",
    summary:
      "Unibody and full-frame correction pulled back to published factory tolerances on a dedicated rack.",
    turnaround: "4–8 business days",
    steps: [
      "Anchor the vehicle and take baseline measurements",
      "Controlled multi-point hydraulic pulls",
      "Re-measure after each pull until in spec",
      "Suspension and alignment verification",
    ],
    included: [
      "Before and after measurement printout",
      "Heavy-duty capability for commercial chassis",
      "Alignment check included with every pull",
    ],
  },
  {
    id: "insurance-claims",
    title: "Insurance Claims Assistance",
    category: "Collision",
    summary:
      "We write the estimate, supplement the hidden damage, and speak to the adjuster directly so you are not chasing paperwork.",
    turnaround: "Estimate submitted within 24 hours of drop-off",
    steps: [
      "Photo and measurement documentation of all damage",
      "Estimate written to industry-standard labor guides",
      "Direct adjuster negotiation and supplements",
      "Final invoice reconciled before you pick up",
    ],
    included: [
      "We work with every major carrier",
      "Supplement handling at no extra cost to you",
      "You choose the shop — not the insurer",
    ],
  },
  {
    id: "color-matching",
    title: "Custom Color Matching",
    category: "Paint",
    summary:
      "Spectrophotometer readings plus sprayed test cards mean the repaired panel disappears into the rest of the vehicle.",
    turnaround: "Matched and sprayed within the paint stage",
    steps: [
      "Read the existing finish with a camera spectrophotometer",
      "Mix the variant formula in-house",
      "Spray and cure a let-down test card against the panel",
      "Adjust the tint until the match is invisible in daylight",
    ],
    included: [
      "Factory codes plus fade-corrected variants",
      "Custom, fleet, and one-off colors reproduced",
      "Metallic, pearl, and tri-coat capability",
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  detail: string;
  before: string;
  after: string;
}

export const TESTIMONIALS = [
  {
    quote:
      "They pulled my truck back to square after a rear-end on the 99 and matched a fifteen-year-old white that I was told could not be blended. You cannot find the repair.",
    name: "Marcus D.",
    context: "F-250 · Bakersfield",
  },
  {
    quote:
      "Handled the entire claim with my adjuster while I was on the road. I dropped the cab off and picked it up looking better than the day I bought it.",
    name: "Rosa V.",
    context: "Owner-operator · Shafter",
  },
  {
    quote:
      "Honest quote, no surprise add-ons, and they called me twice with progress photos. That is rare in this business.",
    name: "Tim H.",
    context: "Accord · Oildale",
  },
];

export const STATS = [
  { value: 18, suffix: "+", label: "Years in business" },
  { value: 4200, suffix: "+", label: "Vehicles restored" },
  { value: 340, suffix: "+", label: "Five-star reviews" },
];

export const CARRIERS = [
  "STATE FARM",
  "GEICO",
  "PROGRESSIVE",
  "ALLSTATE",
  "FARMERS",
  "USAA",
  "MERCURY",
  "AAA",
  "TRAVELERS",
  "NATIONWIDE",
];

export const DAMAGE_TYPES = [
  "Collision damage",
  "Dent or ding",
  "Scratch or scuff",
  "Full repaint",
  "Rust or paint failure",
  "Frame or structural",
  "Not sure — please advise",
];
