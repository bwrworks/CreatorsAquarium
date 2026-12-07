import React from "react";
import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { MAINTENANCE_PLANS } from "@/lib/data/plans";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Monthly Aquarium Maintenance Plans Bengaluru | AMC Care",
  description:
    "Predictable, flexible monthly aquarium AMC maintenance plans across Bengaluru. Routine visits, water parameter testing, filter overhauls, and algae management from ₹1,499/mo.",
  keywords: [
    "aquarium AMC Bangalore",
    "monthly aquarium maintenance Bangalore",
    "fish tank AMC Bengaluru",
    "aquarium maintenance contract Bangalore",
    "fish tank service plans Bengaluru",
    "annual aquarium maintenance Bengaluru",
  ],
  alternates: {
    canonical: `${BASE_URL}/maintenance-plans`,
  },
  openGraph: {
    title: "Monthly Aquarium Maintenance Plans Bengaluru | Creators Aquarium",
    description:
      "Predictable, scheduled aquatic care for Bengaluru homes and offices. Bi-weekly and weekly care from ₹1,499/mo.",
    url: `${BASE_URL}/maintenance-plans`,
    images: [`${BASE_URL}/images/routine-aquarium-care.jpg`],
  },
};

export default function MaintenancePlansPage() {
  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Maintenance Plans", url: "/maintenance-plans" },
  ]);

  const plansJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Creators Aquarium Monthly Maintenance Plans",
    description: "Scheduled recurring aquarium maintenance and AMC plans in Bengaluru.",
    itemListElement: MAINTENANCE_PLANS.map((plan, index) => ({
      "@type": "Offer",
      position: index + 1,
      name: plan.name,
      description: `${plan.cadence} for ${plan.targetTank}. Includes ${plan.features.join(", ")}.`,
      price: plan.priceMonthly.replace(/[^\d]/g, ""),
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.priceMonthly.replace(/[^\d]/g, ""),
        priceCurrency: "INR",
        unitText: "MONTH",
      },
      availability: "https://schema.org/InStock",
      url: `${BASE_URL}/maintenance-plans`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(plansJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-20 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
              RECURRING AMC CARE
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Monthly Aquarium Maintenance Plans
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Predictable, scheduled aquatic care tailored for Bengaluru homes, clinics, and corporate offices. Upfront scope confirmation with zero forced online checkout.
            </p>
          </div>

          {/* Plan Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MAINTENANCE_PLANS.map((plan) => {
              const isHighlighted = plan.isRecommended || plan.isPopular;
              return (
                <div
                  key={plan.id}
                  className={`rounded-2xl bg-white border p-7 flex flex-col justify-between transition-all ${
                    isHighlighted
                      ? "border-[#15803D] ring-2 ring-[#15803D]/15 shadow-lg"
                      : "border-[#DCE4DF] hover:border-[#B8C7BE] shadow-xs"
                  }`}
                >
                  <div className="space-y-4">
                    {isHighlighted && (
                      <span className="inline-block px-3 py-1 rounded-md bg-[#15803D] text-white text-[10px] font-bold uppercase tracking-wider">
                        Most Popular
                      </span>
                    )}

                    <div>
                      <h2 className="text-xl font-serif text-[#0F172A] font-bold">
                        {plan.name}
                      </h2>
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

                    <ul className="space-y-2.5 pt-4 border-t border-[#EFF4F1] text-xs text-[#475569]">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 space-y-2.5">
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
                    <span className="block text-center text-[10px] text-[#64748B]">
                      Starting from · Upfront quote before start
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Direct Action Banner */}
          <div className="p-8 sm:p-12 rounded-2xl bg-[#0B1F2A] text-white text-center space-y-6">
            <div className="space-y-2 max-w-xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold">
                Predictable Monthly Care
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Flexible plans with transparent pricing. Final scope confirmed before start. Pause or adjust anytime with simple notice.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <OpenQuoteModalButton
                defaultService="Monthly AMC Consultation"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Discuss Plan Options
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I'd like to discuss a monthly care plan for my tank in Bengaluru."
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

            <p className="text-[11px] text-slate-400">
              Have an oversized or corporate display? Custom weekly SLAs available.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
