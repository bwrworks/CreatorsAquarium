"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowUpRight, MessageCircle } from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { useQuoteModal } from "@/components/context/QuoteModalContext";

export function Navbar() {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Custom Setup", href: "/setup" },
    { name: "Maintenance & Plans", href: "/maintenance" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center transition-all duration-200 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-sm"
            : "bg-white/90 backdrop-blur-sm border-b border-neutral-200/80"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center group py-0.5 flex-shrink-0"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="relative h-10 sm:h-11 w-[178px] sm:w-[215px]">
                <Image
                  src="/brand/logo-horizontal-light.png"
                  alt="Creators Aquarium - Where Oceans Meet Nature"
                  fill
                  sizes="(max-width: 640px) 178px, 215px"
                  className="object-contain object-left transition-transform duration-200 group-hover:scale-[1.02]"
                  priority
                />
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-[13px] font-semibold tracking-wide transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-[#0A0A0A] border-b-2 border-[#0A0A0A] pb-0.5"
                        : "text-neutral-500 hover:text-[#0A0A0A]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0A] hover:bg-neutral-100 transition-colors py-2 px-3 rounded-lg border border-neutral-200 bg-white"
                title="Call Creators Aquarium"
              >
                <Phone className="w-3.5 h-3.5 text-[#0A0A0A]" />
                <span>{BRAND.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => openQuoteModal("NEW SETUP")}
                className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold tracking-wide text-white bg-[#0A0A0A] hover:bg-neutral-800 rounded-lg transition-colors shadow-xs cursor-pointer"
              >
                <span>Get Free Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>

            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => openQuoteModal("NEW SETUP")}
                className="px-3.5 py-2 text-xs font-bold text-white bg-[#0A0A0A] hover:bg-neutral-800 rounded-lg shadow-xs cursor-pointer"
              >
                Get Quote
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#0A0A0A] rounded-lg border border-neutral-200 bg-neutral-50 cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[68px] z-40 bg-white border-t border-neutral-200 px-6 py-6 flex flex-col justify-between overflow-y-auto lg:hidden shadow-xl">
          <div className="flex flex-col space-y-1">
            <span className="text-[11px] uppercase tracking-[0.14em] text-neutral-500 pb-2 font-bold border-b border-neutral-200">
              Navigation
            </span>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-semibold py-3 border-b border-neutral-100 transition-colors ${
                    isActive ? "text-[#0A0A0A] underline underline-offset-4" : "text-neutral-600 hover:text-[#0A0A0A]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-6 border-t border-neutral-200 flex flex-col gap-3">
            <a
              href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 text-center text-xs font-bold text-[#0A0A0A] bg-neutral-50 border border-neutral-200 rounded-lg flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call: {BRAND.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openQuoteModal("NEW SETUP");
              }}
              className="w-full py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white bg-[#0A0A0A] rounded-lg shadow-sm cursor-pointer"
            >
              Request a Free Quote
            </button>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 text-center text-xs font-bold text-[#0A0A0A] bg-neutral-100 border border-neutral-200 rounded-lg flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
