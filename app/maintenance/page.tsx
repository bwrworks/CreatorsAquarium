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

      <div className="bg-white text-[#0A0A0A] py-14 sm:py-18 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-18">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]">
              SINGLE VISITS · MONTHLY AMC · RELOCATION
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0A0A0A] tracking-tight font-bold">
              Aquarium Maintenance &amp; Monthly Plans
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Disciplined cleaning, water parameter testing, filter servicing, and safe relocation across Bengaluru—with transparent starting prices and zero online checkout required.
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                ON-DEMAND VISITS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#0A0A0A] font-bold">
                One-Time Cleaning &amp; Specialist Care
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MAINTENANCE_SERVICES.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-[#0A0A0A] p-6 flex flex-col justify-between shadow-xs space-y-5 transition-colors"
                >
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-neutral-500">
                        {svc.category}
                      </span>
                      <h3 className="text-xl font-serif text-[#0A0A0A] font-bold mt-0.5">
                        {svc.title}
                      </h3>
                      <p className="text-[11px] text-neutral-500 mt-0.5">{svc.tagline}</p>
                    </div>

                    <div className="pt-3 border-t border-neutral-200">
                      <span className="text-[10px] text-neutral-500 uppercase font-bold block">
                        Starting From
                      </span>
                      <span className="text-2xl font-bold text-[#0A0A0A]">
                        {svc.startingPrice}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {svc.shortDescription}
                    </p>

                    <ul className="space-y-2 pt-2 border-t border-neutral-200 text-xs text-neutral-600">
                      {svc.inclusions.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0A0A0A] flex-shrink-0 mt-0.5" />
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
                    className="w-full py-2.5 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer text-center block"
                  >
                    Book {svc.title}
                  </OpenQuoteModalButton>
                </div>
              ))}
            </div>
          </div>

          <div id="plans" className="border-t border-neutral-200 pt-14 space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                MONTHLY CARE PLANS (AMC)
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
                Predictable Monthly Maintenance
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600">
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
                        ? "border-[#0A0A0A] ring-2 ring-[#0A0A0A]/15 shadow-lg"
                        : "border-neutral-200 shadow-xs"
                    }`}
                  >
                    <div className="space-y-4">
                      {isHighlighted && (
                        <span className="inline-block px-3 py-1 rounded-md bg-[#0A0A0A] text-white text-[10px] font-bold uppercase tracking-wider">
                          Most Popular
                        </span>
                      )}

                      <div>
                        <h3 className="text-xl font-serif text-[#0A0A0A] font-bold">
                          {plan.name}
                        </h3>
                        <p className="text-[11px] text-neutral-500 mt-0.5 font-semibold">
                          {plan.cadence}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-neutral-100">
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-bold text-[#0A0A0A]">
                            {plan.priceMonthly}
                          </span>
                          <span className="text-xs text-neutral-500">/ month</span>
                        </div>
                        <span className="block text-[11px] text-neutral-600 mt-1">
                          {plan.targetTank}
                        </span>
                      </div>

                      <ul className="space-y-2 pt-3 border-t border-neutral-100 text-xs text-neutral-600">
                        {plan.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0A0A0A] flex-shrink-0 mt-0.5" />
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
                            ? "bg-[#0A0A0A] text-white hover:bg-neutral-800"
                            : "bg-neutral-100 text-[#0A0A0A] hover:bg-neutral-200 border border-neutral-300"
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

          <div
            id="relocation"
            className="rounded-2xl bg-neutral-50 border border-neutral-200 p-7 sm:p-10 space-y-6 shadow-xs"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-200 pb-6">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                  INTRA-BENGALURU TANK SHIFTING · FROM ₹1,999
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#0A0A0A] font-bold">
                  Safe Aquarium Relocation
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-2xl">
                  Moving home or office in Bengaluru? We handle draining, livestock transport, bio-media preservation, stand leveling, and re-commissioning.
                </p>
              </div>
              <OpenQuoteModalButton
                service="AQUARIUM RELOCATION"
                className="px-6 py-3 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex-shrink-0"
              >
                Request Relocation Quote
              </OpenQuoteModalButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-[#0A0A0A] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0A0A0A]">Aerated Livestock Transit</h3>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    Fish moved in temperature-buffered, battery-aerated containers to minimize stress.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#0A0A0A] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0A0A0A]">Wet Bio-Media Preservation</h3>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    Filter sponges &amp; bio-rings kept submerged in mature tank water so beneficial bacteria survive.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-[#0A0A0A] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0A0A0A]">Padded Glass &amp; Re-Leveling</h3>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    Wrapped tank transport, stand re-leveling, plumbing reconnection, and water refill at destination.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div id="process" className="border-t border-neutral-200 pt-14 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                HOW IT WORKS
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
                4-Step Visit SOP &amp; Digital Report
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {sopSteps.map((s) => (
                <div
                  key={s.step}
                  className="p-6 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2 shadow-xs"
                >
                  <span className="font-mono text-xl font-extrabold text-[#0A0A0A] block">
                    {s.step}
                  </span>
                  <h3 className="text-base font-serif text-[#0A0A0A] font-bold">
                    {s.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

            <ServiceReportCard />
          </div>

          <div className="p-10 rounded-2xl bg-[#0A0A0A] text-white text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              Book Maintenance for Your Bengaluru Aquarium
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto">
              Upfront quote confirmed before any visit. Zero online payment required.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <OpenQuoteModalButton
                service="AQUARIUM MAINTENANCE"
                className="px-7 py-3.5 rounded-lg bg-white hover:bg-neutral-200 text-[#0A0A0A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request Maintenance Quote
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I would like to book aquarium maintenance in Bengaluru."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                className="px-6 py-3.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call: {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
