import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#0B1F2A] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1 & 2: Brand Logo & Contact */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-block group py-1">
              <div className="relative w-56 sm:w-64 aspect-[751/665]">
                <Image
                  src="/brand/logo-clean.png"
                  alt="Creators Aquarium - Where Oceans Meet Nature"
                  fill
                  sizes="(max-width: 640px) 224px, 256px"
                  className="object-contain object-left transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            </Link>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Custom aquarium design, build, turnkey installation, and disciplined ongoing maintenance across Bengaluru. From 1 ft nano cubes to 6 ft statement ecosystems.
            </p>

            <div className="pt-1 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>{BRAND.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>{BRAND.hours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#4ADE80]" />
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                  className="font-semibold text-white hover:text-[#4ADE80] transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Setup & Maintenance Services */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Aquarium Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/setup"
                  className="text-white hover:text-[#4ADE80] font-semibold transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
                  <span>Custom Aquarium Setup</span>
                </Link>
              </li>
              <li>
                <Link href="/maintenance" className="hover:text-[#4ADE80] transition-colors">
                  Aquarium Maintenance
                </Link>
              </li>
              <li>
                <Link href="/services/planted-aquarium" className="hover:text-[#4ADE80] transition-colors">
                  Planted Aquascape Care
                </Link>
              </li>
              <li>
                <Link href="/services/marine-aquarium" className="hover:text-[#4ADE80] transition-colors">
                  Marine Fish-Only Care
                </Link>
              </li>
              <li>
                <Link href="/services/relocation" className="hover:text-[#4ADE80] transition-colors">
                  Aquarium Relocation
                </Link>
              </li>
              <li>
                <Link href="/maintenance-plans" className="hover:text-[#4ADE80] transition-colors">
                  Monthly Care Plans (AMC)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Company & Guides */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Company & Guides
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/about" className="hover:text-[#4ADE80] transition-colors">
                  About Us & Standards
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-[#4ADE80] transition-colors">
                  How It Works (SOP)
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#4ADE80] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#4ADE80] transition-colors">
                  Client Scapes Gallery
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#4ADE80] transition-colors">
                  All Services Directory
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#4ADE80] transition-colors">
                  Contact & Bengaluru Areas
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Direct Action */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              Direct Contact
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Send tank or room photos on WhatsApp for an itemized quote before scheduling.
            </p>
            <div className="space-y-2.5 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-xs font-bold text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp: {BRAND.phoneDisplay}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900/70 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{BRAND.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright and Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            &copy; {currentYear} Creators Aquarium. All rights reserved. Bengaluru, Karnataka.
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#4ADE80] transition-colors">
              Privacy Notice
            </Link>
            <Link href="/terms" className="hover:text-[#4ADE80] transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
