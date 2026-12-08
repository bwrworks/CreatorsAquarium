export interface GalleryItem {
  id: string;
  title: string;
  category: "Planted" | "Freshwater" | "Hardscape";
  image: string;
  tankSpec: string;
  scope: string;
  description: string;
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
      "Multi-peak rock layout draped in lush aquatic moss, framed by stem plants, a bright foreground carpet, cherry shrimp, and schooling fish.",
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
  },
  {
    id: "g-dragon-canyon",
    title: "Dragon Stone Canyon Valley",
    category: "Planted",
    image: "/images/scapes/dragon-stone-canyon-planted.jpg",
    tankSpec: "Rimless Glass · CO₂ Assisted",
    scope: "Hardscape & Planted Path",
    description:
      "Symmetrical Ohko dragon stone canyon flanking a clean white sand path, finished with stem accents, CO₂ drop checker monitoring, and cardinal tetras.",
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
  },
  {
    id: "g-dragon-hardscape",
    title: "Dragon Stone Canyon Hardscape Stage",
    category: "Hardscape",
    image: "/images/scapes/dragon-stone-valley-hardscape.jpg",
    tankSpec: "Rimless Glass · Build Stage",
    scope: "Rockwork & Sand Path",
    description:
      "Foundation rock placement and sand-path grading before planting—showing how every aquascape is structured from the base up.",
  },
];
