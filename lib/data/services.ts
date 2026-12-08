export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: "Freshwater" | "Planted" | "Marine" | "Relocation";
  startingPrice: string;
  priceNote: string;
  shortDescription: string;
  inclusions: string[];
}

export const MAINTENANCE_SERVICES: ServiceItem[] = [
  {
    id: "routine",
    slug: "routine",
    title: "Routine Maintenance",
    tagline: "Healthy, established freshwater tanks",
    category: "Freshwater",
    startingPrice: "₹799 / visit",
    priceNote: "For routine upkeep; ₹1,499+ for overgrown deep cleaning.",
    shortDescription:
      "Partial water change (25%–35%), glass detailing, light substrate vacuum, mechanical filter rinse, and pH/TDS/temperature check.",
    inclusions: [
      "25%–35% conditioned, temperature-matched water change",
      "Internal & external glass cleaning (non-scratch tools)",
      "Substrate siphon & debris extraction",
      "Mechanical filter media rinse & impeller check",
      "Water test (pH, TDS, temperature) + WhatsApp report",
    ],
  },
  {
    id: "deep-clean",
    slug: "deep-clean",
    title: "Deep Clean & Algae Overhaul",
    tagline: "Neglected, cloudy, or algae-heavy tanks",
    category: "Freshwater",
    startingPrice: "₹1,499 / visit",
    priceNote: "Based on tank volume and algae buildup.",
    shortDescription:
      "Intensive algae removal, canister/sump overhaul, deep substrate vacuum, and safe biological re-conditioning without crashing your cycle.",
    inclusions: [
      "Algae scrubbing on glass, rocks, and driftwood",
      "Full canister or sump filter clean & hose flush",
      "Deep substrate detritus vacuuming",
      "Controlled partial water replacement & dechlorination",
      "Parameter testing & equipment safety audit",
    ],
  },
  {
    id: "planted",
    slug: "planted",
    title: "Planted Aquascape Care",
    tagline: "Nature aquariums & CO₂ systems",
    category: "Planted",
    startingPrice: "₹1,499 / visit",
    priceNote: "Depends on tank size, plant density & CO₂ setup.",
    shortDescription:
      "Surgical plant trimming, carpet shaping, CO₂ diffuser cleaning & bubble rate tuning, algae spot-treatment, and dosing review.",
    inclusions: [
      "Stem & carpet trimming with curved stainless scissors",
      "CO₂ diffuser scrub, drop-checker refresh & rate check",
      "Spot algae treatment & moss detailing",
      "Macro/micro fertilizer & lighting schedule check",
      "Water chemistry audit (pH, TDS, Nitrate)",
    ],
  },
  {
    id: "marine",
    slug: "marine",
    title: "Marine Fish-Only Care",
    tagline: "Saltwater fish-only & sump systems",
    category: "Marine",
    startingPrice: "₹2,499 / visit",
    priceNote: "Strictly fish-only saltwater systems (no coral).",
    shortDescription:
      "Optical refractometer salinity calibration, RO/DI synthetic saltwater mixing, protein skimmer cleaning, and sump detritus clearing.",
    inclusions: [
      "Optical refractometer salinity check (1.024–1.025 SG)",
      "RO/DI synthetic saltwater mix & water change",
      "Protein skimmer cup, neck & venturi flush",
      "Sump vacuuming & filter sock / media clean",
      "Salinity, pH, Ammonia & Nitrate testing",
    ],
  },
];
