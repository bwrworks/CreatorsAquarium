import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { SERVICES } from "@/lib/data/services";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { ServiceReportCard } from "@/components/ui/ServiceReportCard";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Professional Aquarium Maintenance & Cleaning Bengaluru | From ₹799",
  description:
    "Disciplined routine maintenance, deep cleaning, planted aquascaping care, and marine fish-only servicing across Bengaluru. Transparent upfront pricing from ₹799/visit.",
  keywords: [
    "aquarium maintenance Bangalore",
    "fish tank cleaning Bengaluru",
    "aquarium deep cleaning Bangalore",
    "planted aquarium maintenance Bengaluru",
    "marine aquarium maintenance Bangalore",
    "aquarium relocation Bengaluru",
  ],
  alternates: {
    canonical: `${BASE_URL}/maintenance`,
  },
  openGraph: {
    title: "Professional Aquarium Maintenance Bengaluru | Creators Aquarium",
    description:
      "We clean it, test it, check the equipment, and keep the system running properly across Bengaluru. Starting from ₹799/visit.",
    url: `${BASE_URL}/maintenance`,
    images: [`${BASE_URL}/images/routine-aquarium-care.jpg`],
  },
};

export default function MaintenanceHubPage() {
  const maintenanceServices = SERVICES.filter((s) => s.slug !== "setup");

  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Maintenance", url: "/maintenance" },
  ]);

  const serviceCatalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Aquarium Maintenance & Upkeep Services",
    serviceType: "Aquarium Cleaning & Maintenance",
    provider: {
      "@type": "LocalBusiness",
      name: BRAND.name,
      telephone: BRAND.phone,
      url: BASE_URL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Bengaluru",
    },
    url: `${BASE_URL}/maintenance`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceCatalogJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-20 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-20">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
              ON-DEMAND &amp; RECURRING CARE
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Professional Aquarium Maintenance
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              We clean it, test water chemistry, inspect filtration, and keep your ecosystem stable across Bengaluru. Controlled partial water changes, glass detailing, and digital service logs.
            </p>
          </div>

          {/* 4 Core Maintenance Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {maintenanceServices.map((svc) => (
              <div
                key={svc.id}
                className="rounded-2xl bg-white border border-[#DCE4DF] hover:border-[#15803D]/50 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300 space-y-5"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-[#0284C7]">
                      {svc.category}
                    </span>
                    <h2 className="text-lg font-serif text-[#0F172A] font-bold mt-0.5">
                      {svc.title}
                    </h2>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed">
                    {svc.shortDescription}
                  </p>

                  <div className="pt-2 border-t border-[#EFF4F1]">
                    <span className="text-[10px] text-[#64748B] uppercase font-bold block">
                      Starting From
                    </span>
                    <span className="text-xl font-bold text-[#15803D]">
                      {svc.startingPrice}
                    </span>
                  </div>

                  <ul className="space-y-2 pt-2 border-t border-[#EFF4F1] text-xs text-[#475569]">
                    {svc.inclusions.slice(0, 3).map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] flex-shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <OpenQuoteModalButton
                    service={svc.title}
                    tankType={svc.category === "Freshwater" ? "Freshwater" : svc.category}
                    className="w-full py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer text-center block"
                  >
                    Request Quote
                  </OpenQuoteModalButton>

                  <Link
                    href={`/services/${svc.slug}`}
                    className="w-full py-2 rounded-lg bg-[#F8FAF8] hover:bg-[#EFF4F1] border border-[#DCE4DF] text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors text-center block"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Before & After Comparison */}
          <div className="border-t border-[#DCE4DF] pt-16 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                RESTORATION RESULTS
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                Before &amp; After Deep Cleaning
              </h2>
            </div>
            <BeforeAfterSlider />
          </div>

          {/* Relocation Banner */}
          <div className="rounded-2xl bg-white border border-[#DCE4DF] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#0284C7]">
                LOGISTICS &amp; MOVING
              </span>
              <h3 className="text-xl font-serif text-[#0F172A] font-bold">
                Relocating Your Aquarium in Bengaluru?
              </h3>
              <p className="text-xs sm:text-sm text-[#475569]">
                Safe intra-city transit with aerated livestock containers and mature bio-media preservation.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <OpenQuoteModalButton
                service="AQUARIUM RELOCATION"
                className="px-5 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Relocation Quote
              </OpenQuoteModalButton>
              <Link
                href="/services/relocation"
                className="px-5 py-2.5 rounded-lg bg-[#F8FAF8] hover:bg-[#EFF4F1] border border-[#DCE4DF] text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors"
              >
                Details
              </Link>
            </div>
          </div>

          {/* Service Report Differentiator */}
          <div className="border-t border-[#DCE4DF] pt-16 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                ACCOUNTABILITY
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                Every Service. Documented.
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                After every maintenance visit, you receive a digital service report with tested parameters and safety checklist directly on your phone.
              </p>
            </div>

            <ServiceReportCard />
          </div>

          {/* Final CTA */}
          <div className="p-10 rounded-2xl bg-[#0B1F2A] text-white text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              Keep Your Aquarium Healthy &amp; Clear
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
              Schedule a single maintenance visit or explore our monthly AMC care plans. Call or message us at <strong className="text-white">{BRAND.phoneDisplay}</strong>.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <OpenQuoteModalButton
                service="AQUARIUM MAINTENANCE"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request Maintenance Quote
              </OpenQuoteModalButton>

              <Link
                href="/maintenance-plans"
                className="px-7 py-3.5 rounded-lg bg-white text-[#0F172A] hover:bg-slate-100 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                View Monthly Plans
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
