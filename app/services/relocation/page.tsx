import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, Phone, Truck, ShieldCheck, HeartHandshake } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateServiceSchema, generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Aquarium Relocation & Safe Tank Shifting Bengaluru",
  description:
    "Expert aquarium relocation service across Bengaluru. Aerated livestock transit units, biological filter preservation, cushioned glass protection, and fast re-commissioning from ₹1,999.",
  keywords: [
    "aquarium relocation Bangalore",
    "fish tank shifting Bengaluru",
    "move aquarium Bangalore",
    "aquarium moving service Bengaluru",
    "relocate fish tank Bangalore",
    "aquarium transport service Bengaluru",
    "fish relocation Bangalore",
  ],
  alternates: {
    canonical: `${BASE_URL}/services/relocation`,
  },
  openGraph: {
    title: "Aquarium Relocation & Safe Tank Shifting Bengaluru | Creators Aquarium",
    description:
      "Controlled aquarium moving across Bengaluru with aerated livestock transport and bio-media preservation. Quotes from ₹1,999.",
    url: `${BASE_URL}/services/relocation`,
    images: [`${BASE_URL}/images/safe-aquarium-relocation.jpg`],
  },
};

export default function RelocationServicePage() {
  const service = SERVICES.find((s) => s.slug === "relocation")!;

  const serviceJsonLd = generateServiceSchema({
    name: "Aquarium Relocation & Safe Shifting",
    description: service.fullDescription,
    url: "/services/relocation",
    image: `${BASE_URL}${service.image}`,
    startingPrice: "1999",
    category: "Aquarium Moving & Logistics",
  });

  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Aquarium Relocation", url: "/services/relocation" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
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
              LOGISTICS SERVICE
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Aquarium Relocation &amp; Safe Shifting
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Controlled aquarium moving across Bengaluru. Aerated livestock transfer, biological filter preservation, safe glass packaging, and rapid re-commissioning at your new address.
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[16/8] w-full rounded-2xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A] shadow-lg">
            <Image
              src={service.image}
              alt="Aquarium relocation equipment and aerated livestock units"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute bottom-4 left-4 px-4 py-2 rounded-lg bg-white/95 backdrop-blur-sm border border-[#DCE4DF] text-xs text-[#15803D] font-mono font-bold shadow-xs">
              Relocation from ₹1,999
            </div>
          </div>

          {/* 3 Relocation Safety Protocols */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#15803D]">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-serif text-[#0F172A] font-bold">Safe Livestock Transit</h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Livestock transferred into insulated, battery-aerated temperature-buffered transport units to prevent hypoxia and thermal shock.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#0284C7]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-serif text-[#0F172A] font-bold">Bio-Media Preservation</h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Canister sponges and sintered glass bio-rings are sealed submerged in mature tank water so beneficial bacteria colonies stay alive.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#15803D]">
                <Truck className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-serif text-[#0F172A] font-bold">Padded Glass Transit</h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Tanks drained cleanly, substrate stabilized, and glass wrapped in heavy padded transit blankets.
              </p>
            </div>
          </div>

          {/* Service Inclusions */}
          <div className="p-8 rounded-2xl bg-white border border-[#DCE4DF] shadow-xs space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#0F172A] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
              What Every Relocation Service Includes
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#475569]">
              {service.inclusions.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#15803D] mt-0.5 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTAs */}
          <div className="p-10 rounded-2xl bg-[#0B1F2A] text-white text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              Planning to Move Your Aquarium in Bengaluru?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
              Share current and destination localities, tank dimensions, and preferred shifting date for an itemized logistics quote.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <OpenQuoteModalButton
                defaultService="AQUARIUM RELOCATION"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request Relocation Quote
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I need an aquarium relocation quote in Bengaluru."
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

            <div className="text-[11px] text-slate-400 pt-1">
              Starting from. Final pricing depends on tank size, distance, and floor access.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
