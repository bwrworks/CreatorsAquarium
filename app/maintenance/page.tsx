import React from "react";
import type { Metadata } from "next";
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  Truck,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { MAINTENANCE_SERVICES } from "@/lib/data/services";
import { MAINTENANCE_PLANS } from "@/lib/data/plans";
import { ServiceReportCard } from "@/components/ui/ServiceReportCard";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Aquarium Maintenance, Monthly AMC Plans & Relocation Bengaluru",
  description:
    "Aquarium cleaning, planted tank trimming, marine fish-only care, monthly AMC plans (from ₹1,499/mo), and safe tank relocation across Bengaluru. Single visits from ₹799.",
  keywords: [
    "aquarium maintenance Bangalore",
    "fish tank cleaning Bengaluru",
    "aquarium AMC Bangalore",
    "monthly aquarium maintenance Bangalore",
    "planted aquarium maintenance Bengaluru",
    "marine aquarium maintenance Bangalore",
    "aquarium relocation Bengaluru",
  ],
  alternates: {
    canonical: `${BASE_URL}/maintenance`,
  },
  openGraph: {
    title: "Aquarium Maintenance, Monthly Plans & Relocation Bengaluru | Creators Aquarium",
    description:
      "Routine cleaning from ₹799, monthly AMC plans from ₹1,499, and safe aquarium relocation across Bengaluru.",
    url: `${BASE_URL}/maintenance`,
    images: [`${BASE_URL}/images/scapes/moss-mountain-planted-aquascape.jpg`],
  },
};

export default function MaintenanceHubPage() {
  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Maintenance & Plans", url: "/maintenance" },
  ]);

  const serviceCatalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Creators Aquarium Maintenance & AMC Plans Bengaluru",
    description:
      "Single-visit aquarium cleaning, planted care, marine fish-only servicing, monthly AMC plans, and tank relocation in Bengaluru.",
    itemListElement: MAINTENANCE_PLANS.map((plan, index) => ({
      "@type": "Offer",
      position: index + 1,
      name: plan.name,
      description: `${plan.cadence} for ${plan.targetTank}.`,
      price: plan.priceMonthly.replace(/[^\d]/g, ""),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${BASE_URL}/maintenance`,
    })),
  };

  const sopSteps = [
    {
      step: "01",
      title: "Share Tank Photos",
      desc: "Send your tank size, locality, and a photo on WhatsApp for an exact upfront quote.",
    },
    {
      step: "02",
      title: "Controlled Cleaning",
      desc: "25%–35% conditioned water change, glass detailing, substrate siphon, and filter media rinse.",
    },
    {
      step: "03",
      title: "Water Testing",
      desc: "We check pH, TDS, temperature (and salinity/nitrate where needed) and verify pumps/heaters.",
    },
    {
      step: "04",
      title: "WhatsApp Service Report",
      desc: "You receive tested water readings and a completed checklist right after the visit.",
    },
  ];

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

      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-18 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-18">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
              SINGLE VISITS · MONTHLY AMC · RELOCATION
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Aquarium Maintenance &amp; Monthly Plans
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Disciplined cleaning, water parameter testing, filter servicing, and safe relocation across Bengaluru—with transparent starting prices and zero online checkout required.
            </p>
          </div>

          {/* 1. Single-Visit Services */}
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                ON-DEMAND VISITS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#0F172A] font-bold">
                One-Time Cleaning &amp; Specialist Care
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MAINTENANCE_SERVICES.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-2xl bg-white border border-[#DCE4DF] hover:border-[#15803D]/50 p-6 flex flex-col justify-between shadow-xs space-y-5"
                >
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-[#0284C7]">
                        {svc.category}
                      </span>
                      <h3 className="text-xl font-serif text-[#0F172A] font-bold mt-0.5">
                        {svc.title}
                      </h3>
                      <p className="text-[11px] text-[#64748B] mt-0.5">{svc.tagline}</p>
                    </div>

                    <div className="pt-3 border-t border-[#EFF4F1]">
                      <span className="text-[10px] text-[#64748B] uppercase font-bold block">
                        Starting From
                      </span>
                      <span className="text-2xl font-bold text-[#15803D]">
                        {svc.startingPrice}
                      </span>
                    </div>

                    <p className="text-xs text-[#475569] leading-relaxed">
                      {svc.shortDescription}
                    </p>

                    <ul className="space-y-2 pt-2 border-t border-[#EFF4F1] text-xs text-[#475569]">
                      {svc.inclusions.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] flex-shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <OpenQuoteModalButton
                    service={svc.title}
                    tankType={
                      svc.category === "Marine"
                        ? "Marine Fish-Only"
                        : svc.category === "Planted"
                          ? "Planted"
                          : "Freshwater"
                    }
                    className="w-full py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer text-center block"
                  >
                    Book {svc.title}
                  </OpenQuoteModalButton>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Monthly AMC Plans */}
          <div id="plans" className="border-t border-[#DCE4DF] pt-14 space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                MONTHLY CARE PLANS (AMC)
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                Predictable Monthly Maintenance
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                Keep your tank consistently clear without remembering to book. Pause or adjust anytime with simple notice.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MAINTENANCE_PLANS.map((plan) => {
                const isHighlighted = plan.isRecommended || plan.isPopular;
                return (
                  <div
                    key={plan.id}
                    className={`rounded-2xl bg-white border p-6 flex flex-col justify-between transition-all ${
                      isHighlighted
                        ? "border-[#15803D] ring-2 ring-[#15803D]/15 shadow-lg"
                        : "border-[#DCE4DF] shadow-xs"
                    }`}
                  >
                    <div className="space-y-4">
                      {isHighlighted && (
                        <span className="inline-block px-3 py-1 rounded-md bg-[#15803D] text-white text-[10px] font-bold uppercase tracking-wider">
                          Most Popular
                        </span>
                      )}

                      <div>
                        <h3 className="text-xl font-serif text-[#0F172A] font-bold">
                          {plan.name}
                        </h3>
                        <p className="text-[11px] text-[#0284C7] mt-0.5 font-semibold">
                          {plan.cadence}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#EFF4F1]">
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-bold text-[#0F172A]">
                            {plan.priceMonthly}
                          </span>
                          <span className="text-xs text-[#64748B]">/ month</span>
                        </div>
                        <span className="block text-[11px] text-[#475569] mt-1">
                          {plan.targetTank}
                        </span>
                      </div>

                      <ul className="space-y-2 pt-3 border-t border-[#EFF4F1] text-xs text-[#475569]">
                        {plan.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6">
                      <OpenQuoteModalButton
                        defaultService={`AMC Plan: ${plan.name}`}
                        tankType={
                          plan.id === "planted"
                            ? "Planted"
                            : plan.id === "marine"
                              ? "Marine Fish-Only"
                              : "Freshwater"
                        }
                        className={`w-full py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          isHighlighted
                            ? "bg-[#15803D] text-white hover:bg-[#166534]"
                            : "bg-[#F8FAF8] text-[#0F172A] hover:bg-[#EFF4F1] border border-[#DCE4DF]"
                        }`}
                      >
                        Discuss This Plan
                      </OpenQuoteModalButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Relocation Section */}
          <div
            id="relocation"
            className="rounded-2xl bg-white border border-[#DCE4DF] p-7 sm:p-10 space-y-6 shadow-xs"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EFF4F1] pb-6">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                  INTRA-BENGALURU TANK SHIFTING · FROM ₹1,999
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#0F172A] font-bold">
                  Safe Aquarium Relocation
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] max-w-2xl">
                  Moving home or office in Bengaluru? We handle draining, livestock transport, bio-media preservation, stand leveling, and re-commissioning.
                </p>
              </div>
              <OpenQuoteModalButton
                service="AQUARIUM RELOCATION"
                className="px-6 py-3 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex-shrink-0"
              >
                Request Relocation Quote
              </OpenQuoteModalButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-[#15803D] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">Aerated Livestock Transit</h3>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                    Fish moved in temperature-buffered, battery-aerated containers to minimize stress.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#0284C7] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">Wet Bio-Media Preservation</h3>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                    Filter sponges &amp; bio-rings kept submerged in mature tank water so beneficial bacteria survive.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-[#15803D] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">Padded Glass &amp; Re-Leveling</h3>
                  <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                    Wrapped tank transport, stand re-leveling, plumbing reconnection, and water refill at destination.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4. How a Visit Works + Service Report */}
          <div id="process" className="border-t border-[#DCE4DF] pt-14 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                HOW IT WORKS
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                4-Step Visit SOP &amp; Digital Report
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {sopSteps.map((s) => (
                <div
                  key={s.step}
                  className="p-6 rounded-xl bg-white border border-[#DCE4DF] space-y-2 shadow-xs"
                >
                  <span className="font-mono text-xl font-extrabold text-[#0284C7] block">
                    {s.step}
                  </span>
                  <h3 className="text-base font-serif text-[#0F172A] font-bold">
                    {s.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

            <ServiceReportCard />
          </div>

          {/* Final CTA */}
          <div className="p-10 rounded-2xl bg-[#0B1F2A] text-white text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              Book Maintenance for Your Bengaluru Aquarium
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
              Upfront quote confirmed before any visit. Zero online payment required.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <OpenQuoteModalButton
                service="AQUARIUM MAINTENANCE"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request Maintenance Quote
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I would like to book aquarium maintenance in Bengaluru."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-lg bg-white text-[#0F172A] hover:bg-slate-100 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#15803D]" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                className="px-6 py-3.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-bold uppercase tracking-wider text-white hover:text-[#4ADE80] flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#4ADE80]" />
                <span>Call: {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
