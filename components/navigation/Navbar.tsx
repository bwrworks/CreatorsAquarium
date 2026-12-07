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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "New Setup", href: "/setup" },
    { name: "Maintenance", href: "/maintenance" },
    { name: "Plans", href: "/maintenance-plans" },
    { name: "Gallery", href: "/gallery" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#DCE4DF] shadow-sm py-2.5"
            : "bg-white/90 backdrop-blur-sm border-b border-[#DCE4DF]/70 py-3"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo */}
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

            {/* Desktop Navigation Links */}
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
                        ? "text-[#15803D] border-b-2 border-[#15803D] pb-0.5"
                        : "text-[#475569] hover:text-[#0F172A]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Quick Actions (Desktop) */}
            <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#15803D] transition-colors py-2 px-3 rounded-lg border border-[#DCE4DF] hover:border-[#15803D]/40 bg-[#F8FAF8]"
                title="Call Creators Aquarium"
              >
                <Phone className="w-3.5 h-3.5 text-[#15803D]" />
                <span>{BRAND.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => openQuoteModal("NEW SETUP")}
                className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold tracking-wide text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors shadow-sm cursor-pointer"
              >
                <span>Get Free Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>

            {/* Mobile / Tablet Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => openQuoteModal("NEW SETUP")}
                className="px-3.5 py-2 text-xs font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg shadow-xs cursor-pointer"
              >
                Get Quote
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#0F172A] hover:text-[#15803D] rounded-lg border border-[#DCE4DF] bg-[#F8FAF8] cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-[#15803D]" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-down Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[64px] z-40 bg-white border-t border-[#DCE4DF] px-6 py-6 flex flex-col justify-between overflow-y-auto lg:hidden shadow-xl">
          <div className="flex flex-col space-y-1">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#64748B] pb-2 font-bold border-b border-[#DCE4DF]">
              Navigation
            </span>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-semibold py-3 border-b border-[#EFF4F1] transition-colors ${
                    isActive ? "text-[#15803D]" : "text-[#0F172A] hover:text-[#15803D]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-6 border-t border-[#DCE4DF] flex flex-col gap-3">
            <a
              href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 text-center text-xs font-bold text-[#0F172A] bg-[#F8FAF8] border border-[#DCE4DF] rounded-lg flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#15803D]" />
              <span>Call: {BRAND.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openQuoteModal("NEW SETUP");
              }}
              className="w-full py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white bg-[#15803D] rounded-lg shadow-sm cursor-pointer"
            >
              Request a Free Quote
            </button>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 text-center text-xs font-bold text-[#0F172A] bg-[#EFF4F1] border border-[#DCE4DF] rounded-lg flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#15803D]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
