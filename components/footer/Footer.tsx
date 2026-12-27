import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#050505] text-neutral-300 pt-14 pb-24 md:pb-10 border-t border-neutral-800">
      <div className="w-full px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-neutral-800">
          {/* Col 1 & 2: Brand Logo & Contact */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block group py-1">
              <div className="relative w-52 sm:w-60 aspect-[751/665]">
                <Image
                  src="/brand/logo-clean.png"
                  alt="Creators Aquarium - Where Oceans Meet Nature"
                  fill
                  sizes="(max-width: 640px) 208px, 240px"
                  className="object-contain object-left transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            </Link>

            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Custom aquarium design, installation (1 ft – 6 ft), scheduled maintenance, and digital water testing across North &amp; East Bengaluru — within 15 km of Kammanahalli.
            </p>

            <div className="pt-1 space-y-2 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-white" />
                <span>{BRAND.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-white" />
                <span>{BRAND.hours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-white" />
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                  className="font-semibold text-white hover:text-neutral-300 transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Services */}
          <div className="space-y-3">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Services
            </h2>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/setup"
                  className="text-white hover:text-neutral-300 font-semibold transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span>Custom Aquarium Setup</span>
                </Link>
              </li>
              <li>
                <Link href="/maintenance" className="hover:text-white transition-colors">
                  Aquarium Maintenance
                </Link>
              </li>
              <li>
                <Link href="/maintenance#plans" className="hover:text-white transition-colors">
                  Monthly Care Plans (AMC)
                </Link>
              </li>
              <li>
                <Link href="/maintenance#relocation" className="hover:text-white transition-colors">
                  Aquarium Relocation
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div className="space-y-3">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Explore
            </h2>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Client Scapes Gallery
                </Link>
              </li>
              <li>
                <Link href="/maintenance#process" className="hover:text-white transition-colors">
                  How Maintenance Works
                </Link>
              </li>
              <li>
                <Link href="/#builds" className="hover:text-white transition-colors">
                  Build Breakdowns
                </Link>
              </li>
              <li>
                <Link href="/#sample-report" className="hover:text-white transition-colors">
                  Sample Service Report
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Quote Form
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Direct Action */}
          <div className="space-y-4">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Direct Contact
            </h2>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Send tank or room photos on WhatsApp for an upfront quote.
            </p>
            <div className="space-y-2.5 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-neutral-200 text-xs font-bold text-[#0A0A0A] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp: {BRAND.phoneDisplay}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-semibold text-neutral-200 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-white" />
                <span>{BRAND.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <div>
            &copy; {currentYear} Creators Aquarium. All rights reserved. Bengaluru, Karnataka.
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Notice
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
