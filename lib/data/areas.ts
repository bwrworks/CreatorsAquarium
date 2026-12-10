export interface BengaluruArea {
  slug: string;
  name: string;
  nearbyAreas: string[];
  headline: string;
  summary: string;
  commonTankNeeds: string[];
  waterNote: string;
}

export const BENGALURU_AREAS: BengaluruArea[] = [
  {
    slug: "indiranagar",
    name: "Indiranagar",
    nearbyAreas: ["HAL 2nd Stage", "Domlur", "Ulsoor", "CV Raman Nagar"],
    headline: "Aquarium Setup & Maintenance in Indiranagar, Bengaluru",
    summary:
      "On-site custom aquarium installations, planted aquascape trimming, and bi-weekly tank cleaning across Indiranagar apartments, independent homes, cafes, and studios.",
    commonTankNeeds: [
      "Low-iron rimless planted tanks (2 ft – 4 ft) for apartments and living rooms",
      "Bi-weekly CO₂ tuning, stem plant trimming, and algae control",
      "Quiet canister filtration setups for bedrooms and study spaces",
    ],
    waterNote:
      "Indiranagar homes often mix Cauvery and borewell water; we measure TDS and KH on every visit before conditioning partial water changes.",
  },
  {
    slug: "koramangala",
    name: "Koramangala",
    nearbyAreas: ["Koramangala 1st–8th Block", "Ejipura", "BTM Layout", "Jakksandra"],
    headline: "Aquarium Setup & Cleaning in Koramangala, Bengaluru",
    summary:
      "Scheduled freshwater and planted aquarium servicing, algae deep cleaning, and custom tank builds for Koramangala residences, clinics, and offices.",
    commonTankNeeds: [
      "Deep-cleaning overhauls for algae-heavy freshwater community tanks",
      "Custom cabinetry and moisture-sealed stands for 3 ft – 5 ft living room builds",
      "Safe intra-Bengaluru tank relocation when shifting apartments",
    ],
    waterNote:
      "We test pH, TDS, KH, and nitrate on site during every Koramangala maintenance visit and send a WhatsApp water log right after completion.",
  },
  {
    slug: "whitefield",
    name: "Whitefield",
    nearbyAreas: ["ITPL", "Brookefield", "Varthur", "Hoodi", "Marathahalli"],
    headline: "Aquarium Service & Custom Builds in Whitefield, Bengaluru",
    summary:
      "Routine tank cleaning, monthly AMC visits, and turnkey custom setups for Whitefield gated communities, villas, and corporate lobbies.",
    commonTankNeeds: [
      "4 ft – 6 ft statement freshwater and planted displays for villas and offices",
      "Hard-water scale & high-TDS management common in East Bengaluru borewell supply",
      "Monthly AMC maintenance plans (1, 2, or 4 visits/month)",
    ],
    waterNote:
      "Many Whitefield apartments run on high-TDS borewell water; we check TDS and KH before water replacement and advise RO blending when keeping sensitive planted species.",
  },
  {
    slug: "hsr-layout",
    name: "HSR Layout",
    nearbyAreas: ["HSR Sectors 1–7", "Bellandur", "Agara", "Haralur"],
    headline: "Aquarium Maintenance & Setup in HSR Layout, Bengaluru",
    summary:
      "Dedicated freshwater, planted aquascape, and marine fish tank servicing plus custom installations across HSR Layout homes and startups.",
    commonTankNeeds: [
      "Desktop 1 ft nano planted cubes and 2–3 ft home aquascapes",
      "Canister filter servicing, impeller cleaning, and controlled 25%–35% water changes",
      "Weekend and weekday technician slots between 9:00 AM and 7:30 PM",
    ],
    waterNote:
      "Every HSR Layout visit includes parameter testing (pH, TDS, KH, temperature) and a completed checklist sent directly to your WhatsApp.",
  },
  {
    slug: "sarjapur-road",
    name: "Sarjapur Road",
    nearbyAreas: ["Kaikondrahalli", "Kasavanahalli", "Carmelaram", "Bellandur"],
    headline: "Custom Aquariums & Tank Cleaning on Sarjapur Road, Bengaluru",
    summary:
      "Full-service custom aquarium installation, scheduled cleaning, and safe tank shifting across Sarjapur Road villas and apartment complexes.",
    commonTankNeeds: [
      "Large 4 ft – 6 ft sump-filtered displays for villa drawing rooms",
      "Borewell TDS and mineral balancing for planted and community fish",
      "Aerated livestock transport and wet bio-media relocation across Bengaluru",
    ],
    waterNote:
      "Sarjapur Road properties frequently rely on tanker or borewell water; our technicians measure TDS and KH before conditioning new water to protect fish and plants.",
  },
];

export function getAreaBySlug(slug: string): BengaluruArea | undefined {
  return BENGALURU_AREAS.find((a) => a.slug === slug);
}
