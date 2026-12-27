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
    startingPrice: "₹1,000 / visit + transportation",
    priceNote: "For routine upkeep; ₹2,000 + transportation for overgrown deep cleaning.",
    shortDescription:
      "Partial water change (25%–35%), glass detailing, light substrate vacuum, mechanical filter rinse, and pH/TDS/temperature check.",
    inclusions: [
      "25%–35% conditioned, temperature-matched water change",
      "Internal & external glass cleaning (non-scratch tools)",
      "Substrate siphon & debris extraction",
      "Mechanical filter media rinse in tank water & impeller check",
      "Water test (pH, TDS, temperature) + WhatsApp report",
    ],
  },
  {
    id: "deep-clean",
    slug: "deep-clean",
    title: "Deep Clean & Algae Overhaul",
    tagline: "Neglected, cloudy, or algae-heavy tanks",
    category: "Freshwater",
    startingPrice: "₹2,000 / visit + transportation",
    priceNote: "Based on tank volume and algae buildup. Transportation extra.",
    shortDescription:
      "Intensive algae removal, canister/sump overhaul, deep substrate vacuum, and controlled biological re-conditioning.",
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
    title: "Planted Aquascape Care & Replanting",
    tagline: "Nature aquariums & CO₂ systems",
    category: "Planted",
    startingPrice: "₹2,999 / visit + transportation",
    priceNote: "Replanting included as needed. Depends on tank size, plant density & CO₂ setup. Transportation extra.",
    shortDescription:
      "Surgical plant trimming, carpet shaping, CO₂ diffuser cleaning & bubble rate tuning, algae spot-treatment, and KH/pH review.",
    inclusions: [
      "Stem & carpet trimming with curved stainless scissors",
      "CO₂ diffuser scrub, drop-checker refresh & rate check",
      "Spot algae treatment & moss detailing",
      "Macro/micro fertilizer & lighting schedule check",
      "Water chemistry audit (pH, KH, TDS, Nitrate)",
    ],
  },
  {
    id: "marine",
    slug: "marine",
    title: "Marine Fish Care",
    tagline: "Saltwater fish & sump systems",
    category: "Marine",
    startingPrice: "₹2,499 / visit + transportation",
    priceNote: "Marine fish & saltwater fish setups. Transportation extra.",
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
