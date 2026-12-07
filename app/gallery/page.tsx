import React from "react";
import type { Metadata } from "next";
import { GALLERY_ITEMS } from "@/lib/data/gallery";
import { GalleryGrid } from "@/components/ui/GalleryGrid";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Aquarium Gallery & Client Scapes Bengaluru",
  description:
    "Explore real client aquascapes, planted nature layouts, biotope tanks, and custom installations crafted by Creators Aquarium across Bengaluru.",
  keywords: [
    "aquarium gallery Bangalore",
    "planted aquarium designs Bengaluru",
    "aquascaping inspirations Bangalore",
    "fish tank photos Bengaluru",
    "custom aquarium setups Bangalore",
  ],
  alternates: {
    canonical: `${BASE_URL}/gallery`,
  },
  openGraph: {
    title: "Aquarium Gallery & Client Scapes Bengaluru | Creators Aquarium",
    description:
      "Real client planted aquascapes, biotope tanks, and technical setups across Bengaluru.",
    url: `${BASE_URL}/gallery`,
    images: [`${BASE_URL}/images/scapes/moss-mountain-planted-aquascape.jpg`],
  },
};

export default function GalleryPage() {
  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Gallery", url: "/gallery" },
  ]);

  const galleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Creators Aquarium Client Scapes & Inspirations Bengaluru",
    description:
      "Photographic gallery of custom aquarium setups, planted biotopes, and technical maintenance work in Bengaluru.",
    url: `${BASE_URL}/gallery`,
    image: GALLERY_ITEMS.map((item) => ({
      "@type": "ImageObject",
      name: item.title,
      caption: item.description,
      contentUrl: `${BASE_URL}${item.image}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-20 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
              PORTFOLIO &amp; INSPIRATIONS
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Client Scapes &amp; Setup Gallery
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Browse real custom aquariums, planted nature scapes, freshwater biotopes, and maintenance restorations built for Bengaluru homes and offices.
            </p>
          </div>

          <GalleryGrid items={GALLERY_ITEMS} />

          <div className="p-6 rounded-xl bg-white border border-[#DCE4DF] text-center text-xs text-[#64748B]">
            Photos labeled <strong className="text-[#15803D]">Client Build</strong> showcase actual customer aquariums designed, hardscaped, or maintained by Creators Aquarium.
          </div>
        </div>
      </div>
    </>
  );
}
