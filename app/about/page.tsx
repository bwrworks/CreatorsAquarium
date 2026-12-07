import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { ShieldCheck, Droplets, Wrench, FileCheck, MessageCircle, Phone } from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Creators Aquarium Bengaluru | Professional Aquatic Care",
  description:
    "Learn about Creators Aquarium: Bengaluru's aquarium setup and maintenance team dedicated to biological balance, transparent pricing, and digital service reports.",
  keywords: [
    "about Creators Aquarium Bangalore",
    "aquarium maintenance team Bengaluru",
    "aquascaping specialists Bangalore",
    "professional aquarium technicians Bengaluru",
  ],
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
  openGraph: {
    title: "About Creators Aquarium Bengaluru | Professional Aquatic Care",
    description:
      "Bringing disciplined technical competence, transparent pricing, and high-end botanical aquascaping to Bengaluru homes and businesses.",
    url: `${BASE_URL}/about`,
    images: [`${BASE_URL}/images/routine-aquarium-care.jpg`],
  },
};

export default function AboutPage() {
  const standards = [
    {
      title: "Biological Balance Over Brute Force",
      desc: "We never perform 100% destructive tank flushes. Partial, conditioned water changes safeguard beneficial nitrifiers and keep livestock calm.",
      icon: Droplets,
    },
    {
      title: "Documented Parameter Logs",
      desc: "Every maintenance visit tests key parameters (pH, TDS, temperature, nitrate). You receive a digital summary so you always know your tank's state.",
      icon: FileCheck,
    },
    {
      title: "Surgical Tool Hygiene",
      desc: "Our technicians use curved stainless-steel tools, felt scrubbers, and clean siphons to prevent glass scratches and cross-contamination.",
      icon: Wrench,
    },
    {
      title: "Ethical Livestock & Water Standards",
      desc: "We prioritize livestock welfare, healthy freshwater communities, and fish-only marine systems with natural rock hardscaping.",
      icon: ShieldCheck,
    },
  ];

  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ]);

  const aboutPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Creators Aquarium Bengaluru",
    description: "Background, standards, and mission of Creators Aquarium.",
    url: `${BASE_URL}/about`,
    mainEntity: {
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-20 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
              OUR STANDARDS
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              About Creators Aquarium
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Born from a desire to bring disciplined technical competence, transparent pricing, and calm botanical aquascaping to Bengaluru homes and businesses.
            </p>
          </div>

          {/* Brand Mission Story */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4 text-sm text-[#475569] leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#0F172A] font-bold">
                &ldquo;Beautiful aquariums are designed thoughtfully and maintained with discipline.&rdquo;
              </h2>
              <p>
                In Bengaluru, aquarium owners frequently encounter informal cleaners who scrub glass with abrasive pads and crash biological stability.
              </p>
              <p>
                <strong className="text-[#0F172A]">Creators Aquarium</strong> brings disciplined craftsmanship to aquatic living spaces. We design, source, build, and install custom aquariums from 1 ft to 6 ft, then provide dependable ongoing care with documented reports after every visit.
              </p>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A] shadow-lg">
              <Image
                src="/images/routine-aquarium-care.jpg"
                alt="Creators Aquarium technician meticulously maintaining a nature aquascape"
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>
          </div>

          {/* 4 Pillars of Excellence */}
          <div className="space-y-8 pt-10 border-t border-[#DCE4DF]">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                OPERATIONAL INTEGRITY
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] mt-1 font-bold">
                How We Protect Your Ecosystem
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {standards.map((s, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-[#DCE4DF] shadow-xs space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#15803D]">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-serif text-[#0F172A] font-bold">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="p-10 rounded-2xl bg-[#0B1F2A] text-white text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              Experience the Creators Difference
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
              Get in touch with our team for an upfront assessment of your aquarium.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <OpenQuoteModalButton
                defaultService="About Page Consultation"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request a Service Quote
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I'd like to learn more about your aquarium maintenance services in Bengaluru."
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
