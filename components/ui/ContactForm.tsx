"use client";

import React, { useState, useId } from "react";
import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { BRAND, BENGALURU_LOCALITIES } from "@/lib/constants";

export function ContactForm() {
  const formId = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [locality, setLocality] = useState(BENGALURU_LOCALITIES[0]);
  const [tankType, setTankType] = useState("Freshwater");
  const [tankSize, setTankSize] = useState("3 FT");
  const [service, setService] = useState("AQUARIUM MAINTENANCE");
  const [serviceCadence, setServiceCadence] = useState("One-time visit");
  const [preferredTime, setPreferredTime] = useState("Anytime (9 AM – 7:30 PM)");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (digits.length < 10) {
      setError("Please provide a valid 10-digit WhatsApp or mobile number.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: phone.trim(),
          email: email.trim() || undefined,
          locality,
          service,
          tankType,
          tankSize,
          serviceCadence,
          preferredTime,
          notes: notes.trim() || undefined,
          source: "Contact Page Form",
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        setError(
          errBody.error || "Failed to submit inquiry. Please message us on WhatsApp directly."
        );
        setLoading(false);
        return;
      }
    } catch {
      // Proceed to WhatsApp handoff if network request fails
    }

    setLoading(false);
    setSubmitted(true);
  };

  const whatsappQuickMessage = [
    `*Service Inquiry - Creators Aquarium*`,
    `*Name:* ${name.trim() || "Customer"}`,
    `*Phone:* ${phone.trim() || "Not provided"}`,
    `*Locality:* ${locality}`,
    `*Service:* ${service}`,
    `*Tank:* ${tankType} (${tankSize})`,
    `*Frequency:* ${serviceCadence}`,
    `*Preferred Time:* ${preferredTime}`,
    notes.trim() ? `*Notes:* ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  if (submitted) {
    return (
      <div className="text-center py-10 space-y-4">
        <div className="w-14 h-14 rounded-full bg-neutral-100 border border-neutral-300 flex items-center justify-center mx-auto text-[#0A0A0A]">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-2xl font-serif text-[#0A0A0A] font-bold">
          Inquiry Received — Send Tank Photos on WhatsApp
        </h3>
        <p className="text-sm text-neutral-600 max-w-sm mx-auto leading-relaxed">
          Thank you, {name}. Our team has received your inquiry for {locality}. Tap below to open WhatsApp with your details pre-filled and share tank or space photos.
        </p>
        <div className="pt-3">
          <a
            href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
              whatsappQuickMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Open WhatsApp Chat Now</span>
          </a>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-lg bg-neutral-50 border border-neutral-300 text-base sm:text-xs text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] focus:ring-2 focus:ring-neutral-900/10 transition-colors placeholder-neutral-400";

  return (
    <div>
      <div className="mb-6">
        <span className="text-[11px] uppercase font-bold tracking-[0.14em] text-neutral-500">
          UPFRONT ESTIMATE
        </span>
        <h2 className="text-2xl font-serif text-[#0A0A0A] mt-1 font-bold">
          Request a Service Quote
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 mt-1">
          Share your aquarium details below. We review specs and confirm an itemized quote before scheduling.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 p-3 rounded-lg bg-neutral-900 text-white text-xs font-medium"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${formId}-name`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Your Name *
            </label>
            <input
              id={`${formId}-name`}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Anand Rao"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor={`${formId}-phone`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              WhatsApp / Phone *
            </label>
            <input
              id={`${formId}-phone`}
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit number"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${formId}-locality`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Bengaluru Locality *
            </label>
            <select
              id={`${formId}-locality`}
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className={inputClass}
            >
              {BENGALURU_LOCALITIES.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor={`${formId}-email`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Email (Optional)
            </label>
            <input
              id={`${formId}-email`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="For digital report copies"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${formId}-tankType`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Tank Type
            </label>
            <select
              id={`${formId}-tankType`}
              value={tankType}
              onChange={(e) => setTankType(e.target.value)}
              className={inputClass}
            >
              <option value="Freshwater">Freshwater Community</option>
              <option value="Planted">Planted / Nature Aquascape</option>
              <option value="Marine">Marine Fish-Only (Saltwater)</option>
              <option value="Cichlid">Cichlid Biotope</option>
              <option value="New Setup">Planning New Setup</option>
            </select>
          </div>
          <div>
            <label
              htmlFor={`${formId}-tankSize`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Tank Size
            </label>
            <select
              id={`${formId}-tankSize`}
              value={tankSize}
              onChange={(e) => setTankSize(e.target.value)}
              className={inputClass}
            >
              <option value="1 FT">1 FT (Nano Desktop)</option>
              <option value="2 FT">2 FT (approx 60–80L)</option>
              <option value="3 FT">3 FT (approx 120–160L)</option>
              <option value="4 FT">4 FT (approx 200–280L)</option>
              <option value="5+ FT">5–6 FT Large / Sump</option>
              <option value="Custom">Custom / Commercial</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${formId}-service`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Service Requested
            </label>
            <select
              id={`${formId}-service`}
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={inputClass}
            >
              <option value="AQUARIUM MAINTENANCE">Routine Maintenance (from ₹799)</option>
              <option value="DEEP CLEANING">Deep Clean &amp; Overhaul (from ₹1,499)</option>
              <option value="PLANTED AQUARIUM CARE">Planted Care &amp; Trimming (from ₹1,499)</option>
              <option value="MARINE FISH-ONLY CARE">Marine Fish-Only Care (from ₹2,499)</option>
              <option value="SETUP & INSTALLATION">New Setup &amp; Commissioning</option>
              <option value="RELOCATION">Aquarium Relocation (from ₹1,999)</option>
              <option value="MONTHLY AMC PLAN">Monthly AMC Plan Consultation</option>
            </select>
          </div>

          <div>
            <label
              htmlFor={`${formId}-time`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Preferred Contact Time
            </label>
            <select
              id={`${formId}-time`}
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className={inputClass}
            >
              <option value="Anytime (9 AM – 7:30 PM)">Anytime (9 AM – 7:30 PM)</option>
              <option value="Morning (9 AM – 12 PM)">Morning (9 AM – 12 PM)</option>
              <option value="Afternoon (12 PM – 4 PM)">Afternoon (12 PM – 4 PM)</option>
              <option value="Evening (4 PM – 7:30 PM)">Evening (4 PM – 7:30 PM)</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor={`${formId}-cadence`}
            className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
          >
            Frequency (Optional)
          </label>
          <select
            id={`${formId}-cadence`}
            value={serviceCadence}
            onChange={(e) => setServiceCadence(e.target.value)}
            className={inputClass}
          >
            <option value="One-time visit">One-time visit / Consultation</option>
            <option value="Monthly AMC (1 visit/mo)">Essential AMC (1 visit/month)</option>
            <option value="Bi-weekly AMC (2 visits/mo)">Standard AMC (2 visits/month)</option>
            <option value="Weekly Commercial Care">Weekly Care (Commercial)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${formId}-notes`}
            className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
          >
            Notes / Tank Status (Optional)
          </label>
          <textarea
            id={`${formId}-notes`}
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tell us about current algae, filtration issues, or room dimensions for a new setup..."
            className={inputClass}
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-5 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Inquiry...</span>
              </>
            ) : (
              <>
                <span>Submit for Firm Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        <div className="text-center text-[11px] text-neutral-500">
          Zero online payment required. Call / WhatsApp:{" "}
          <strong className="text-[#0A0A0A]">{BRAND.phoneDisplay}</strong>
        </div>
      </form>
    </div>
  );
}
