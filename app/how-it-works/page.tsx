import React from "react";
import type { Metadata } from "next";
import {
  MessageSquare,
  Search,
  Wrench,
  FileCheck2,
  CalendarCheck,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ServiceReportCard } from "@/components/ui/ServiceReportCard";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { getWhatsAppUrl, BRAND } from "@/lib/constants";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "How It Works | Aquarium Maintenance SOP Bengaluru",
  description:
    "Learn about Creators Aquarium's 5-step aquarium service SOP in Bengaluru: initial water parameter testing, controlled partial water changes, filter maintenance, and digital service reports.",
  keywords: [
    "how aquarium cleaning works",
    "aquarium maintenance procedure Bangalore",
    "fish tank cleaning SOP Bengaluru",
    "aquarium water testing procedure",
    "professional aquarium service steps",
  ],
  alternates: {
    canonical: `${BASE_URL}/how-it-works`,
  },
  openGraph: {
    title: "How Creators Aquarium Works | Standard Operating Procedure Bengaluru",
    description:
      "A disciplined 5-step process: diagnostics, controlled water handling, filter maintenance, and digital parameter reporting.",
    url: `${BASE_URL}/how-it-works`,
    images: [`${BASE_URL}/images/routine-aquarium-care.jpg`],
  },
};

export default function HowItWorksPage() {
  const steps = [
    {
      step: "01",
      title: "Share Tank Details",
      desc: "Tell us your aquarium size, ecosystem type, and Bengaluru location. Photos on WhatsApp help us assess current condition immediately.",
      icon: MessageSquare,
    },
    {
      step: "02",
      title: "Diagnostics & Upfront Quote",
      desc: "We review water volume, filtration type, and livestock requirements to confirm a firm quote before any work begins.",
      icon: Search,
    },
    {
      step: "03",
      title: "Disciplined Technical Service",
      desc: "Controlled partial water change, glass detailing, substrate siphoning, impeller wash, and mechanical filter rinse.",
      icon: Wrench,
    },
    {
      step: "04",
      title: "Digital Service Report",
      desc: "Receive verified water parameter logs (pH, TDS, temperature), hardware safety checkmarks, and notes directly on WhatsApp.",
      icon: FileCheck2,
    },
    {
      step: "05",
      title: "Ongoing Care Options",
      desc: "Continue on-demand or transition to a predictable monthly AMC plan with priority scheduling and zero lock-ins.",
      icon: CalendarCheck,
    },
  ];

  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "How It Works", url: "/how-it-works" },
  ]);

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How Professional Aquarium Maintenance Works at Creators Aquarium",
    description:
      "Standard operating procedure for scheduled aquarium maintenance and water testing in Bengaluru.",
    step: steps.map((s, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: s.title,
      itemListElement: {
        "@type": "HowToDirection",
        text: s.desc,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-20 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Page Header */}
          <div className="max-w-3xl mb-12 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
              STANDARDIZED SOP
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              How Creators Aquarium Works
            </h1>
            <p className="text-sm sm:text-base text-[#475569]">
              A disciplined 5-step Standard Operating Procedure followed across every maintenance visit in Bengaluru.
            </p>
          </div>

          {/* 5-Step Process Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {steps.map((s, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-white border border-[#DCE4DF] hover:border-[#15803D]/50 transition-colors shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-extrabold text-[#0284C7]">
                    {s.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#15803D]">
                    <s.icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-lg font-serif text-[#0F172A] font-bold">
                    {s.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Sample Service Report */}
          <div className="border-t border-[#DCE4DF] pt-16 mb-16">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                SIGNATURE DIFFERENTIATOR
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] mt-1 font-bold">
                Your Aquarium. Documented.
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] mt-2">
                Every standard and recurring service visit culminates in an itemized parameter log sent directly to your WhatsApp.
              </p>
            </div>

            <ServiceReportCard />
          </div>

          {/* Bottom CTA Banner */}
          <div className="rounded-2xl bg-[#0B1F2A] text-white p-8 sm:p-12 text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              Experience Professional Aquarium Care in Bengaluru
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
              Book a one-time maintenance overhaul or discuss a tailored monthly plan. Upfront quotation with zero online payment required. Call:{" "}
              <strong className="text-white">{BRAND.phoneDisplay}</strong>
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <OpenQuoteModalButton
                defaultService="How It Works Service Request"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request a Service Quote
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I read your SOP and would like to schedule a visit in Bengaluru."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-lg bg-white text-[#0F172A] hover:bg-slate-100 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#15803D]" />
                <span>WhatsApp Us Directly</span>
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
