import React from "react";
import type { Metadata } from "next";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { BRAND, BENGALURU_LOCALITIES, getWhatsAppUrl } from "@/lib/constants";
import { ContactForm } from "@/components/ui/ContactForm";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Creators Aquarium Bengaluru | Book Service & WhatsApp",
  description:
    "Request upfront aquarium setup or maintenance quotations, schedule on-site tank diagnostics, or message Creators Aquarium directly on WhatsApp in Bengaluru. Call +91 92063 36482.",
  keywords: [
    "contact aquarium cleaner Bangalore",
    "book fish tank service Bengaluru",
    "aquarium maintenance phone number Bangalore",
    "aquarium cleaning WhatsApp Bengaluru",
    "Creators Aquarium phone",
  ],
  alternates: {
    canonical: `${BASE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Creators Aquarium Bengaluru | Book Service & WhatsApp",
    description:
      "Request an upfront service quotation, schedule an on-site tank assessment, or message our team directly on WhatsApp.",
    url: `${BASE_URL}/contact`,
    images: [`${BASE_URL}/images/scapes/moss-mountain-planted-aquascape.jpg`],
  },
};

export default function ContactPage() {
  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ]);

  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Creators Aquarium Bengaluru",
    description:
      "Contact information, booking form, phone, and WhatsApp communication channels for Creators Aquarium in Bengaluru.",
    url: `${BASE_URL}/contact`,
    mainEntity: {
      "@type": "LocalBusiness",
      name: BRAND.name,
      telephone: BRAND.phone,
      email: BRAND.email,
      url: BASE_URL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: BRAND.phone,
        contactType: "customer service",
        areaServed: "Bengaluru",
        availableLanguage: ["English", "Hindi", "Kannada"],
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-20 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
              DIRECT CONTACT &amp; BOOKINGS
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Contact Creators Aquarium
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Request an upfront service quotation, schedule an on-site tank assessment, or message our team directly on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Direct Info & Coverage */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 sm:p-8 rounded-2xl bg-white border border-[#DCE4DF] space-y-6 shadow-xs">
                <h2 className="text-2xl font-serif text-[#0F172A] font-bold">
                  Direct Contact Channels
                </h2>

                <div className="space-y-5 text-xs sm:text-sm text-[#475569]">
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#15803D] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-[#64748B] uppercase tracking-wider font-semibold">
                        Direct Telephone
                      </span>
                      <a
                        href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                        className="text-base font-bold text-[#0F172A] hover:text-[#15803D] transition-colors"
                      >
                        {BRAND.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MessageCircle className="w-5 h-5 text-[#15803D] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-[#64748B] uppercase tracking-wider font-semibold">
                        WhatsApp Dispatch
                      </span>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-[#15803D] hover:text-[#166534] transition-colors"
                      >
                        {BRAND.phoneDisplay} (Direct Chat)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#0284C7] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-[#64748B] uppercase tracking-wider font-semibold">
                        Email Inquiries
                      </span>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="font-medium text-[#0F172A] hover:text-[#15803D] transition-colors"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#0284C7] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-[#64748B] uppercase tracking-wider font-semibold">
                        Operating Hours
                      </span>
                      <span className="text-[#0F172A] font-medium">{BRAND.hours}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bengaluru Locality Coverage */}
              <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#15803D]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                    Bengaluru Service Coverage
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {BENGALURU_LOCALITIES.filter((l) => l !== "Other Bengaluru Area").map((loc) => (
                    <span
                      key={loc}
                      className="px-2.5 py-1 rounded-md bg-[#F8FAF8] border border-[#DCE4DF] text-[11px] font-medium text-[#475569]"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Quote Intake Form */}
            <div className="lg:col-span-7">
              <div className="p-7 sm:p-10 rounded-2xl bg-white border border-[#DCE4DF] shadow-md">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
