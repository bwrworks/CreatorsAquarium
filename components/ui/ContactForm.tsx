"use client";

import React, { useState, useId } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Loader2, MessageCircle, Camera, X } from "lucide-react";
import { BRAND, BENGALURU_LOCALITIES } from "@/lib/constants";
import { compressImageFile, UploadedImage } from "@/lib/imageUtils";

const MAX_PHOTOS = 3;

export function ContactForm() {
  const formId = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [locality, setLocality] = useState(BENGALURU_LOCALITIES[0]);
  const [tankType, setTankType] = useState("Freshwater");
  const [tankSize, setTankSize] = useState("3 FT");
  const [service, setService] = useState("AQUARIUM MAINTENANCE");
  const [budgetRange, setBudgetRange] = useState("Not sure / Quote needed");
  const [serviceCadence, setServiceCadence] = useState("One-time visit");
  const [preferredTime, setPreferredTime] = useState("Anytime (9 AM – 7:30 PM)");
  const [notes, setNotes] = useState("");
  const [photos, setPhotos] = useState<UploadedImage[]>([]);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const remaining = MAX_PHOTOS - photos.length;
    if (remaining <= 0) {
      setError(`You can attach up to ${MAX_PHOTOS} photos.`);
      return;
    }

    setUploadingPhotos(true);
    try {
      const compressed = await Promise.all(files.slice(0, remaining).map(compressImageFile));
      setPhotos((prev) => [...prev, ...compressed].slice(0, MAX_PHOTOS));
    } catch {
      setError("Could not process one of the selected photos. Please use JPG, PNG, or WebP.");
    } finally {
      setUploadingPhotos(false);
      e.target.value = "";
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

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
          budgetRange,
          serviceCadence,
          preferredTime,
          notes: notes.trim() || undefined,
          photos,
          source: "Contact Page Structured Booking Form",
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
      setError("Network error submitting inquiry. Please try WhatsApp below.");
      setLoading(false);
      return;
    }

    setLoading(false);
    setSubmitted(true);
  };

  const whatsappQuickMessage = [
    `*Booking Request - Creators Aquarium*`,
    `*Name:* ${name.trim() || "Customer"}`,
    `*Phone:* ${phone.trim() || "Not provided"}`,
    `*Locality:* ${locality}`,
    `*Service:* ${service}`,
    `*Tank:* ${tankType} (${tankSize})`,
    `*Budget:* ${budgetRange}`,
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
          Booking Inquiry Received
        </h3>
        <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
          Thank you, {name}. Our Bengaluru team received your details{photos.length > 0 ? ` and ${photos.length} photo(s)` : ""} for {locality} and will respond with an itemized quote.
        </p>
        <div className="pt-3">
          <a
            href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
              whatsappQuickMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-neutral-100 border border-neutral-300 text-[#0A0A0A] text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Message on WhatsApp (Optional)</span>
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
          STRUCTURED BOOKING INTAKE
        </span>
        <h2 className="text-2xl font-serif text-[#0A0A0A] mt-1 font-bold">
          Book a Setup Quote or Tank Visit
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 mt-1">
          Submit your tank size, area, budget, and photos directly below—we confirm pricing before scheduling.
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
              Bengaluru Location *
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor={`${formId}-tankType`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Aquarium Type
            </label>
            <select
              id={`${formId}-tankType`}
              value={tankType}
              onChange={(e) => setTankType(e.target.value)}
              className={inputClass}
            >
              <option value="Freshwater">Freshwater</option>
              <option value="Planted">Planted</option>
              <option value="Marine Fish">Marine Fish (Saltwater)</option>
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
              <option value="1 FT">1 FT (Nano)</option>
              <option value="2 FT">2 FT (60–80L)</option>
              <option value="3 FT">3 FT (120–160L)</option>
              <option value="4 FT">4 FT (200–280L)</option>
              <option value="5 FT">5 FT (Large)</option>
              <option value="6 FT">6 FT (Oversized)</option>
              <option value="Custom">Custom / Commercial</option>
            </select>
          </div>
          <div>
            <label
              htmlFor={`${formId}-budget`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Budget Range
            </label>
            <select
              id={`${formId}-budget`}
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              className={inputClass}
            >
              <option value="Maintenance (₹1,000–₹3,999 + transportation)">Maintenance (₹1,000–₹3,999 + transportation)</option>
              <option value="Under ₹25,000">Setup Under ₹25,000</option>
              <option value="₹25,000–₹50,000">Setup ₹25,000–₹50,000</option>
              <option value="₹50,000–₹1,00,000">Setup ₹50,000–₹1,00,000</option>
              <option value="₹1,00,000+">Setup ₹1,00,000+</option>
              <option value="Not sure / Quote needed">Not sure / Quote needed</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
              <option value="AQUARIUM MAINTENANCE">Routine Cleaning (from ₹1,000 + transportation)</option>
              <option value="DEEP CLEANING">Deep Clean (from ₹2,000 + transportation)</option>
              <option value="PLANTED AQUARIUM CARE">Planted Care & Replanting (from ₹2,999 + transportation)</option>
              <option value="MARINE FISH CARE">Marine Fish Care (from ₹2,499 + transportation)</option>
              <option value="SETUP & INSTALLATION">New Setup &amp; Build</option>
              <option value="RELOCATION">Tank Relocation (from ₹1,999 + transportation)</option>
              <option value="MONTHLY AMC PLAN">Monthly AMC Plan</option>
            </select>
          </div>

          <div>
            <label
              htmlFor={`${formId}-cadence`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Frequency
            </label>
            <select
              id={`${formId}-cadence`}
              value={serviceCadence}
              onChange={(e) => setServiceCadence(e.target.value)}
              className={inputClass}
            >
              <option value="One-time visit">One-time / New Build</option>
              <option value="Monthly AMC (1 visit/mo)">Essential AMC (1/mo)</option>
              <option value="Bi-weekly AMC (2 visits/mo)">Standard AMC (2/mo)</option>
              <option value="Weekly Commercial Care">Weekly (Commercial)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor={`${formId}-time`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-1"
            >
              Preferred Time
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

        {/* Photo Upload */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor={`${formId}-photos`}
              className="text-[11px] uppercase tracking-wider font-semibold text-neutral-600"
            >
              Upload Tank or Space Photos (Optional · Max {MAX_PHOTOS})
            </label>
            <span className="text-[11px] text-neutral-500">
              {photos.length}/{MAX_PHOTOS} attached
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {photos.length < MAX_PHOTOS && (
              <label
                htmlFor={`${formId}-photos`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-50 hover:bg-neutral-100 border border-dashed border-neutral-400 text-xs font-semibold text-[#0A0A0A] cursor-pointer transition-colors"
              >
                {uploadingPhotos ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Camera className="w-4 h-4" />
                )}
                <span>{uploadingPhotos ? "Compressing..." : "Attach Photos"}</span>
                <input
                  id={`${formId}-photos`}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            )}

            {photos.map((photo, idx) => (
              <div
                key={`${photo.filename}-${idx}`}
                className="relative w-20 h-16 rounded-lg overflow-hidden border border-neutral-300 bg-white"
              >
                <Image
                  src={photo.dataUrl}
                  alt={`Uploaded space or tank photo ${idx + 1}`}
                  fill
                  unoptimized
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(idx)}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#0A0A0A]/85 text-white flex items-center justify-center cursor-pointer"
                  aria-label={`Remove photo ${idx + 1}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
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

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={loading || uploadingPhotos}
            className="flex-1 py-3.5 px-5 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Booking...</span>
              </>
            ) : (
              <>
                <span>Submit Booking Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <a
            href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
              whatsappQuickMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3.5 px-5 rounded-lg bg-white hover:bg-neutral-100 border border-neutral-300 text-[#0A0A0A] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Instead</span>
          </a>
        </div>

        <div className="text-center text-[11px] text-neutral-500">
          Zero online payment required. Direct line:{" "}
          <strong className="text-[#0A0A0A]">{BRAND.phoneDisplay}</strong>
        </div>
      </form>
    </div>
  );
}
