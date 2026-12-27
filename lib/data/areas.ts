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
    slug: "kammanahalli",
    name: "Kammanahalli",
    nearbyAreas: ["Kalyan Nagar", "HRBR Layout", "Banaswadi", "Horamavu"],
    headline: "Aquarium Setup & Maintenance in Kammanahalli, Bengaluru",
    summary:
      "Our home base. Custom aquarium installations, planted aquascape care, and scheduled tank cleaning across Kammanahalli, Kalyan Nagar, and HRBR Layout homes, cafes, and clinics.",
    commonTankNeeds: [
      "Custom freshwater, planted, and marine setups from 1 ft to 6 ft",
      "Scheduled cleaning and monthly AMC plans with WhatsApp water reports",
      "Fastest technician slots — we are based in the neighbourhood",
    ],
    waterNote:
      "Kammanahalli homes mix Cauvery and borewell supply; we test TDS, KH, and pH on every visit before conditioning replacement water.",
  },
  {
    slug: "hebbal",
    name: "Hebbal",
    nearbyAreas: ["Thanisandra", "Nagavara", "Sahakara Nagar", "RT Nagar"],
    headline: "Aquarium Setup & Maintenance in Hebbal, Bengaluru",
    summary:
      "Turnkey custom aquariums and routine tank servicing for Hebbal, Thanisandra, and Manyata Tech Park area apartments, villas, and offices.",
    commonTankNeeds: [
      "Statement living-room and office lobby displays (3 ft – 6 ft)",
      "Monthly AMC plans for busy professionals — cleaning, testing, reports",
      "Safe tank relocation when shifting within North Bengaluru",
    ],
    waterNote:
      "North Bengaluru borewell water often runs hard; we measure TDS and KH on site and advise RO blending for sensitive planted and marine systems.",
  },
  {
    slug: "hennur",
    name: "Hennur",
    nearbyAreas: ["Kothanur", "Horamavu", "Thanisandra", "Bagalur"],
    headline: "Aquarium Service & Custom Builds in Hennur, Bengaluru",
    summary:
      "Custom aquarium design, installation, and scheduled maintenance across Hennur, Kothanur, and Horamavu gated communities and independent homes.",
    commonTankNeeds: [
      "Planted nature aquascapes with CO₂ tuning and trimming",
      "Canister filtration and quiet sump setups for bedrooms and studies",
      "Bi-weekly cleaning with digital water-parameter logs",
    ],
    waterNote:
      "We check pH, TDS, KH, and nitrate during every Hennur visit and condition new water to match your tank before refilling.",
  },
  {
    slug: "kalyan-nagar",
    name: "Kalyan Nagar",
    nearbyAreas: ["Kammanahalli", "HRBR Layout", "Banaswadi", "Horamavu"],
    headline: "Aquarium Setup & Maintenance in Kalyan Nagar, Bengaluru",
    summary:
      "Minutes from our Kammanahalli base — custom aquarium builds, planted aquascape care, and scheduled tank cleaning across Kalyan Nagar and HRBR Layout homes, cafes, and clinics.",
    commonTankNeeds: [
      "Custom freshwater, planted, and marine setups from 1 ft to 6 ft",
      "Scheduled cleaning and monthly AMC plans with WhatsApp water reports",
      "Priority technician slots — Kalyan Nagar is in our home neighbourhood",
    ],
    waterNote:
      "Kalyan Nagar supply mixes Cauvery and borewell water; we test TDS, KH, and pH on every visit before conditioning replacement water.",
  },
  {
    slug: "thanisandra",
    name: "Thanisandra",
    nearbyAreas: ["Nagavara", "Hebbal", "Manyata Tech Park", "Kothanur"],
    headline: "Aquarium Setup & Maintenance in Thanisandra, Bengaluru",
    summary:
      "Turnkey custom aquariums and routine tank servicing for Thanisandra and Manyata Tech Park area apartments, gated communities, and offices.",
    commonTankNeeds: [
      "Statement living-room and office lobby displays (3 ft – 6 ft)",
      "Monthly AMC plans for busy professionals — cleaning, testing, reports",
      "Safe tank relocation when shifting within North Bengaluru",
    ],
    waterNote:
      "Thanisandra borewell water often runs hard; we measure TDS and KH on site and advise RO blending for sensitive planted and marine systems.",
  },
  {
    slug: "yelahanka",
    name: "Yelahanka",
    nearbyAreas: ["Jakkur", "Sahakara Nagar", "Bagalur", "Hebbal"],
    headline: "Aquarium Service & Custom Builds in Yelahanka, Bengaluru",
    summary:
      "Custom aquarium design, installation, and scheduled maintenance across Yelahanka, Jakkur, and Sahakara Nagar homes and gated communities.",
    commonTankNeeds: [
      "Planted nature aquascapes with CO₂ tuning and trimming",
      "Canister filtration and quiet sump setups for bedrooms and studies",
      "Bi-weekly cleaning with digital water-parameter logs",
    ],
    waterNote:
      "We check pH, TDS, KH, and nitrate during every Yelahanka visit and condition new water to match your tank before refilling.",
  },
  {
    slug: "kr-puram",
    name: "KR Puram",
    nearbyAreas: ["Ramamurthy Nagar", "Mahadevapura", "TC Palya", "Horamavu"],
    headline: "Aquarium Setup & Maintenance in KR Puram, Bengaluru",
    summary:
      "Custom aquarium installations, algae deep cleaning, and monthly maintenance plans for KR Puram and Ramamurthy Nagar residences and offices.",
    commonTankNeeds: [
      "Deep-cleaning overhauls for algae-heavy freshwater community tanks",
      "Custom cabinetry and moisture-sealed stands for 3 ft – 5 ft living room builds",
      "Monthly AMC maintenance plans (1, 2, or 4 visits/month)",
    ],
    waterNote:
      "KR Puram properties frequently rely on borewell water; we test TDS and KH before water replacement and condition new water to protect fish and plants.",
  },
  {
    slug: "marathahalli",
    name: "Marathahalli",
    nearbyAreas: ["Whitefield", "Mahadevapura", "HAL", "Bellandur"],
    headline: "Aquarium Service & Custom Builds in Marathahalli, Bengaluru",
    summary:
      "Routine tank cleaning, monthly AMC visits, and turnkey custom setups for Marathahalli apartments, gated communities, and corporate offices.",
    commonTankNeeds: [
      "Low-iron rimless planted tanks (2 ft – 4 ft) for apartments and living rooms",
      "Hard-water scale & high-TDS management common in East Bengaluru borewell supply",
      "Safe intra-Bengaluru tank relocation when shifting apartments",
    ],
    waterNote:
      "Many Marathahalli apartments run on high-TDS borewell water; we check TDS and KH before water replacement and advise RO blending when keeping sensitive planted species.",
  },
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
