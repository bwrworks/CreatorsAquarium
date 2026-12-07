export interface GalleryItem {
  id: string;
  title: string;
  category: "Planted" | "Freshwater" | "Maintenance" | "Setup" | "Process";
  image: string;
  tankSpec: string;
  scope: string;
  description: string;
  isClientBuild?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-moss-mountain",
    title: "Moss Mountain Forest Aquascape",
    category: "Planted",
    image: "/images/scapes/moss-mountain-planted-aquascape.jpg",
    tankSpec: "Rimless Planted · Freshwater",
    scope: "Custom Scape & Planting",
    description:
      "Multi-peak dragon stone mountain layout covered in lush aquatic moss, framed by stem plants, bright foreground carpet, cherry shrimp, and schooling fish.",
    isClientBuild: true,
  },
  {
    id: "g-seiryu-rotala",
    title: "Seiryu Stone & Red Rotala Carpet",
    category: "Planted",
    image: "/images/scapes/seiryu-stone-rotala-carpet.jpg",
    tankSpec: "High-Density Planted Tank",
    scope: "Iwagumi & Stem Contouring",
    description:
      "Dramatic Seiryu rock formations anchored in a dense green carpet with trimmed red Rotala stems and schooling neon tetras.",
    isClientBuild: true,
  },
  {
    id: "g-dragon-canyon",
    title: "Dragon Stone Canyon Valley",
    category: "Planted",
    image: "/images/scapes/dragon-stone-canyon-planted.jpg",
    tankSpec: "Rimless Glass · CO₂ Assisted",
    scope: "Hardscape & Planted Path",
    description:
      "Symmetrical Ohko dragon stone canyon flanking a crisp white sand path, balanced with stem accents, CO₂ drop checker monitoring, and cardinal tetras.",
    isClientBuild: true,
  },
  {
    id: "g-nano-cube",
    title: "Nano Red-Stem & Driftwood Cube",
    category: "Planted",
    image: "/images/scapes/nano-driftwood-planted-cube.jpg",
    tankSpec: "1 ft Nano Rimless Cube",
    scope: "Desktop Aquascape Setup",
    description:
      "Compact desktop rimless cube featuring natural branching driftwood, river stones, crimson alternanthera stems, and fine green cabomba.",
    isClientBuild: true,
  },
  {
    id: "g-discus-biotope",
    title: "Discus & Driftwood Riverbed Display",
    category: "Freshwater",
    image: "/images/scapes/discus-driftwood-river-biotope.jpg",
    tankSpec: "Large Freshwater Biotope",
    scope: "Driftwood & River Sand Layout",
    description:
      "Open-swimming river biotope sculpted with sweeping rootwood, smooth river cobbles, golden sand, and calm planting tailored for discus.",
    isClientBuild: true,
  },
  {
    id: "g-cichlid-biotope",
    title: "Polar Parrot & Stone Cave Biotope",
    category: "Freshwater",
    image: "/images/scapes/cichlid-stone-claypot-biotope.jpg",
    tankSpec: "Freshwater Cichlid System",
    scope: "Hardscape & Shelter Build",
    description:
      "Clean low-maintenance cichlid layout built with dark slate rockwork, fine quartz sand, and a terracotta cave shelter for polar blue parrots.",
    isClientBuild: true,
  },
  {
    id: "g-dragon-hardscape",
    title: "Dragon Stone Canyon Hardscape Stage",
    category: "Setup",
    image: "/images/scapes/dragon-stone-valley-hardscape.jpg",
    tankSpec: "Rimless Glass · Dry-to-Wet Build",
    scope: "Rockwork & Substrate Grading",
    description:
      "Precision rock placement and sand-path layering before full botanical planting—demonstrating our structured hardscape foundation.",
    isClientBuild: true,
  },
  {
    id: "g-maintenance-trim",
    title: "Precision Aquascaping & Moss Sculpting",
    category: "Process",
    image: "/images/routine-aquarium-care.jpg",
    tankSpec: "4 ft High-Tech System",
    scope: "Aquatic Plant Care",
    description:
      "Curved stainless-steel trimming of dense stem plants and moss-covered driftwood hardscape during scheduled maintenance.",
  },
  {
    id: "g-sump-engineering",
    title: "Sump & Cabinet Engineering",
    category: "Setup",
    image: "/images/service-setup.jpg",
    tankSpec: "5 ft Display System",
    scope: "Filtration & Plumbing",
    description:
      "Clean manifold plumbing, overflow management, and accessible under-cabinet filtration engineering.",
  },
  {
    id: "g-restoration",
    title: "Glass & Hardscape Restoration",
    category: "Maintenance",
    image: "/images/after-cleaning.jpg",
    tankSpec: "3 ft Nature Aquarium",
    scope: "Deep Cleaning & Detailing",
    description:
      "Algae removal, glass detailing, canister filter servicing, and controlled water re-conditioning.",
  },
  {
    id: "g-relocation",
    title: "Livestock Relocation Protocol",
    category: "Process",
    image: "/images/safe-aquarium-relocation.jpg",
    tankSpec: "Intra-Bengaluru Transit",
    scope: "Aerated Moving Protocol",
    description:
      "Aerated transit containers and wet biological media preservation deployed for safe residential shifting.",
  },
];
