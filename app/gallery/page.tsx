import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { GALLERY_ITEMS } from "@/lib/data/gallery";
import { GalleryGrid } from "@/components/ui/GalleryGrid";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Aquarium Gallery & Client Scapes Bengaluru",
  description:
    "Explore real client aquascapes, planted nature layouts, biotope tanks, and custom builds crafted by Creators Aquarium across Bengaluru.",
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
      "Real client planted aquascapes, biotope tanks, and custom builds across Bengaluru.",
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
    name: "Creators Aquarium Client Scapes Bengaluru",
    description:
      "Photographic gallery of real custom aquarium setups, planted aquascapes, and freshwater biotopes.",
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
      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-18 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
              100% REAL CLIENT BUILDS
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Client Aquascapes Gallery
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Every photo here is an actual aquarium built or maintained by our team—zero stock or AI renders.
            </p>
          </div>

          <GalleryGrid items={GALLERY_ITEMS} />

          {/* Real Build Progression Pair */}
          <div className="rounded-2xl bg-white border border-[#DCE4DF] p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                REAL BUILD PROGRESSION
              </span>
              <h2 className="text-xl sm:text-2xl font-serif text-[#0F172A] font-bold">
                Dragon Stone Canyon: Hardscape to Planted Finish
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]">
                  <Image
                    src="/images/scapes/dragon-stone-valley-hardscape.jpg"
                    alt="Dragon stone valley hardscape before planting"
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white/95 text-[10px] font-bold uppercase text-[#0F172A]">
                    Stage 1 · Hardscape &amp; Sand Path
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]">
                  <Image
                    src="/images/scapes/dragon-stone-canyon-planted.jpg"
                    alt="Dragon stone valley after planting and CO2 setup"
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#15803D] text-[10px] font-bold uppercase text-white">
                    Stage 2 · Planted &amp; CO₂ Tuned
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
