import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { BRAND } from "@/lib/constants";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Aquarium Services Bengaluru | Maintenance, Setup & Aquascaping",
  description:
    "Explore professional aquarium services in Bengaluru: routine maintenance, custom freshwater & planted aquascaping, marine fish-only systems, setup, and relocation from ₹799.",
  keywords: [
    "aquarium services Bangalore",
    "fish tank cleaning Bengaluru",
    "aquarium maintenance service Bangalore",
    "aquarium setup Bengaluru",
    "planted aquarium aquascaping Bangalore",
    "marine aquarium service Bengaluru",
    "aquarium relocation Bangalore",
  ],
  alternates: {
    canonical: `${BASE_URL}/services`,
  },
  openGraph: {
    title: "Aquarium Services Bengaluru | Maintenance, Setup & Aquascaping",
    description:
      "Disciplined aquarium maintenance, custom setups, planted aquascapes, and safe tank relocation across Bengaluru.",
    url: `${BASE_URL}/services`,
    images: [`${BASE_URL}/images/scapes/moss-mountain-planted-aquascape.jpg`],
  },
};

export default function ServicesPage() {
  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
  ]);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Creators Aquarium Services Bengaluru",
    description:
      "Professional aquarium care, maintenance, setup, and aquascaping services in Bengaluru.",
    itemListElement: SERVICES.map((svc, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: svc.title,
        description: svc.fullDescription,
        url: `${BASE_URL}/services/${svc.slug}`,
        image: `${BASE_URL}${svc.image}`,
        ...(svc.startingPrice.match(/\d/)
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "INR",
                price: svc.startingPrice.replace(/[^\d]/g, ""),
                availability: "https://schema.org/InStock",
              },
            }
          : {}),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-20 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Header */}
          <div className="max-w-3xl mb-12 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
              SPECIALIZED CARE
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Aquarium Care Services
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Everything needed to build and keep freshwater, planted, and marine fish-only systems biologically stable, crystal-clear, and safe for your livestock across Bengaluru.
            </p>
          </div>

          {/* Services List */}
          <div className="space-y-8">
            {SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-[#DCE4DF] hover:border-[#15803D]/50 shadow-xs hover:shadow-md transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Large Image */}
                  <div className="lg:col-span-5 relative aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] uppercase font-bold text-[#15803D] shadow-xs">
                      {svc.category}
                    </div>
                  </div>

                  {/* Details & Scope */}
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#0284C7] font-semibold">
                        {svc.tagline}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-serif text-[#0F172A] mt-0.5 font-bold">
                        {svc.title}
                      </h2>
                    </div>

                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {svc.fullDescription}
                    </p>

                    <div className="pt-1">
                      <span className="text-[11px] uppercase font-bold tracking-wider text-[#0F172A] block mb-2">
                        Key Inclusions:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#475569]">
                        {svc.inclusions.slice(0, 4).map((inc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] flex-shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#EFF4F1] flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="block text-[10px] text-[#64748B] uppercase tracking-wider font-semibold">
                          Starting from
                        </span>
                        <span className="text-lg font-bold text-[#15803D]">
                          {svc.startingPrice}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Link
                          href={svc.slug === "setup" ? "/setup" : `/services/${svc.slug}`}
                          className="px-5 py-2.5 rounded-lg bg-[#F8FAF8] hover:bg-[#EFF4F1] border border-[#DCE4DF] text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors"
                        >
                          View Full Details
                        </Link>

                        <OpenQuoteModalButton
                          defaultService={svc.title}
                          tankType={svc.category === "Freshwater" ? "Freshwater" : svc.category}
                          className="px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Get Quote
                        </OpenQuoteModalButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-xl bg-white border border-[#DCE4DF] text-center text-xs text-[#64748B]">
            Starting prices represent baseline scopes. Final quotes are confirmed upfront based on tank volume, accessibility, and biological condition. Call:{" "}
            <strong className="text-[#0F172A]">{BRAND.phoneDisplay}</strong>
          </div>
        </div>
      </div>
    </>
  );
}
