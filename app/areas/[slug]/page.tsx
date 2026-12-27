import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  MapPin,
  CheckCircle2,
  Droplets,
  ArrowRight,
  Phone,
  MessageCircle,
} from "lucide-react";
import { BENGALURU_AREAS, getAreaBySlug } from "@/lib/data/areas";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { BASE_URL, generateBreadcrumbSchema } from "@/lib/seo";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";

export const dynamicParams = false;

export function generateStaticParams() {
  return BENGALURU_AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};

  return {
    title: area.headline,
    description: `${area.summary} Cleaning from ₹1,000/visit + transportation, AMC plans from ₹1,499/mo + transportation, and custom setups (1 ft – 6 ft).`,
    alternates: {
      canonical: `${BASE_URL}/areas/${area.slug}`,
    },
    openGraph: {
      title: `${area.headline} | ${BRAND.name}`,
      description: area.summary,
      url: `${BASE_URL}/areas/${area.slug}`,
      images: [
        `${BASE_URL}/images/scapes/moss-mountain-planted-aquascape.jpg`,
      ],
    },
  };
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: area.name, url: `/areas/${area.slug}` },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.headline,
    serviceType: "Aquarium Setup, Maintenance & Relocation",
    description: area.summary,
    url: `${BASE_URL}/areas/${area.slug}`,
    provider: {
      "@type": "LocalBusiness",
      name: BRAND.name,
      telephone: BRAND.phone,
      url: BASE_URL,
      address: {
        "@type": "PostalAddress",
        addressLocality: area.name,
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    areaServed: [area.name, ...area.nearbyAreas].map((place) => ({
      "@type": "Place",
      name: `${place}, Bengaluru`,
    })),
  };

  const otherAreas = BENGALURU_AREAS.filter((a) => a.slug !== area.slug);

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

      <div className="bg-white text-[#0A0A0A] py-12 sm:py-16 w-full">
        <div className="w-full px-4 sm:px-8 lg:px-14 space-y-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]">
              <MapPin className="w-3.5 h-3.5" />
              <span>{area.name}, Bengaluru</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif text-[#0A0A0A] tracking-tight font-bold">
              {area.headline}
            </h1>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              {area.summary}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {area.nearbyAreas.map((nearby) => (
                <span
                  key={nearby}
                  className="px-3 py-1 rounded-full bg-neutral-50 border border-neutral-200 text-xs font-medium text-neutral-700"
                >
                  {nearby}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-3">
              <OpenQuoteModalButton
                service={`SERVICE IN ${area.name.toUpperCase()}: Aquarium Setup or Maintenance`}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#0A0A0A] hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book Visit in {area.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </OpenQuoteModalButton>
              <Link
                href="/#sample-report"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-300 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] transition-colors"
              >
                <span>See Sample Water Report</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-5">
              <h2 className="text-xl sm:text-2xl font-serif text-[#0A0A0A] font-bold">
                Common Aquarium Requests in {area.name}
              </h2>
              <ul className="space-y-3 text-sm text-neutral-700">
                {area.commonTankNeeds.map((need) => (
                  <li key={need} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] flex-shrink-0 mt-0.5" />
                    <span>{need}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-neutral-200 flex flex-wrap gap-4 text-xs font-semibold text-[#0A0A0A]">
                <Link href="/setup" className="hover:underline inline-flex items-center gap-1">
                  <span>Custom Setups (1 ft – 6 ft)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/maintenance" className="hover:underline inline-flex items-center gap-1">
                  <span>Maintenance from ₹1,000 + transportation &amp; AMC Plans</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/gallery" className="hover:underline inline-flex items-center gap-1">
                  <span>View Real Client Builds</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200 space-y-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
                <Droplets className="w-4 h-4 text-[#0A0A0A]" />
                <span>Local Water &amp; Field Notes</span>
              </div>
              <h2 className="text-xl font-serif text-[#0A0A0A] font-bold">
                Water Quality in {area.name}
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {area.waterNote}
              </p>

              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2 text-xs text-neutral-700">
                <div className="font-bold text-[#0A0A0A]">Direct Local Scheduling</div>
                <div>Hours: {BRAND.hours}</div>
                <div>
                  Call:{" "}
                  <a
                    href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                    className="font-semibold text-[#0A0A0A] hover:underline inline-flex items-center gap-1"
                  >
                    <Phone className="w-3 h-3" />
                    {BRAND.phoneDisplay}
                  </a>
                </div>
                <div className="pt-1">
                  <a
                    href={getWhatsAppUrl(
                      `Hi Creators Aquarium, I need aquarium service in ${area.name}, Bengaluru.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-[#0A0A0A] hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Message {area.name} Team on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-8 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-500">
              Other Bengaluru Service Areas
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {otherAreas.map((other) => (
                <Link
                  key={other.slug}
                  href={`/areas/${other.slug}`}
                  className="px-3.5 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-xs font-semibold text-[#0A0A0A] transition-colors"
                >
                  {other.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="px-3.5 py-2 rounded-lg bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
              >
                Other Bengaluru Area? Book Here →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
