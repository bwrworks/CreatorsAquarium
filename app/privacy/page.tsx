import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { BASE_URL, generateBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Notice (DPDP Rules 2025)",
  description:
    "Privacy policy for Creators Aquarium in compliance with India's Digital Personal Data Protection Rules 2025.",
  alternates: {
    canonical: `${BASE_URL}/privacy`,
  },
  openGraph: {
    title: "Privacy Notice | Creators Aquarium",
    description:
      "Privacy notice for Creators Aquarium in compliance with India's Digital Personal Data Protection Rules 2025.",
    url: `${BASE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Privacy Notice", url: "/privacy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <div className="bg-white text-[#0A0A0A] py-14 sm:py-20 w-full">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-[#0A0A0A] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]">
              LEGAL COMPLIANCE
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
              Privacy Notice
            </h1>
            <p className="text-xs text-neutral-500">
              Last Updated: 2026 · Compliant with Digital Personal Data Protection (DPDP) Rules 2025
            </p>
          </div>

          <div className="space-y-8 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-200 pt-8 bg-neutral-50 rounded-2xl border p-6 sm:p-10">
            <section className="space-y-3">
              <h2 className="text-base font-serif text-[#0A0A0A] font-bold">1. Introduction &amp; Overview</h2>
              <p>
                Creators Aquarium (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), operating in Bengaluru, Karnataka, India, respects your privacy and is committed to processing your personal data lawfully and transparently. This Privacy Notice outlines our practices regarding data collection through our website (<strong className="text-[#0A0A0A]">creatorsaquarium.com</strong>) in alignment with India&apos;s Digital Personal Data Protection (DPDP) Rules 2025.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-serif text-[#0A0A0A] font-bold">2. Data We Collect</h2>
              <p>
                We collect only the minimum personal data strictly necessary to fulfill your aquarium service inquiries:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-neutral-600">
                <li><strong>Contact Information:</strong> Your name, WhatsApp/mobile telephone number, and optional email address.</li>
                <li><strong>Service &amp; Geographic Data:</strong> Your Bengaluru locality/neighborhood, aquarium type, approximate dimensions, and service requirements.</li>
                <li><strong>Optional Imagery:</strong> Photographs or videos of your aquarium that you voluntarily share via WhatsApp or the review form.</li>
              </ul>
              <p className="text-[#0A0A0A] font-semibold">
                We do not collect financial data, credit card numbers, or online payment details through this website.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-serif text-[#0A0A0A] font-bold">3. Purpose of Processing</h2>
              <p>We process your personal data solely for the following specified purposes:</p>
              <ul className="list-disc pl-5 space-y-1 text-neutral-600">
                <li>Evaluating your aquarium requirements and formulating an upfront service quotation.</li>
                <li>Contacting you via phone or WhatsApp to coordinate technician schedules and dispatch.</li>
                <li>Delivering your post-visit digital Service Report and water parameter summary.</li>
                <li>Managing recurring maintenance schedules if contracted.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-serif text-[#0A0A0A] font-bold">4. Data Sharing &amp; Third Parties</h2>
              <p>
                We never sell, rent, or trade your personal information to third-party advertisers. Your information is accessed exclusively by authorized Creators Aquarium technicians and operational dispatchers for service fulfillment.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-serif text-[#0A0A0A] font-bold">5. Data Retention &amp; Security</h2>
              <p>
                Inquiry records are retained only for as long as necessary to maintain your service relationship and aquarium historical logs. We apply technical safeguards and access restrictions to protect submitted data against unauthorized access.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-serif text-[#0A0A0A] font-bold">6. Your Rights &amp; Grievance Officer</h2>
              <p>
                Under the DPDP Rules 2025, you have the right to access, rectify, or request the erasure of your personal data stored with us. To exercise any of these rights, contact our Data Grievance Desk at:
              </p>
              <div className="p-5 rounded-xl bg-white border border-neutral-200 text-xs space-y-1">
                <span className="block font-bold text-[#0A0A0A]">Grievance Officer: Creators Aquarium Operations</span>
                <span className="block text-neutral-600">Email: contact@creatorsaquarium.com</span>
                <span className="block text-neutral-600">Location: Bengaluru, Karnataka, India</span>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
