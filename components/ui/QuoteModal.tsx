"use client";

import React, { useState, useEffect, useId } from "react";
import {
  X,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Wrench,
  Loader2,
} from "lucide-react";
import { useQuoteModal } from "@/components/context/QuoteModalContext";
import { BENGALURU_LOCALITIES, BRAND, getWhatsAppUrl } from "@/lib/constants";

function normalizeMode(service: string): "setup" | "maintenance" {
  const upper = service.toUpperCase();
  if (
    upper.includes("SETUP") ||
    upper.includes("DESIGN") ||
    upper.includes("BUILD") ||
    upper.includes("INSPIRATIONS")
  ) {
    return "setup";
  }
  return "maintenance";
}

function normalizeAquariumType(val: string): string {
  const lower = val.toLowerCase();
  if (lower.includes("marine") || lower.includes("saltwater")) return "Marine Fish-Only";
  if (lower.includes("planted") || lower.includes("nature")) return "Planted";
  if (lower.includes("cichlid")) return "Cichlid Biotope";
  return "Freshwater";
}

function normalizeMaintenanceService(service: string): string {
  const upper = service.toUpperCase();
  if (upper.includes("PLANTED")) return "Planted Care & Trimming (from ₹1,499)";
  if (upper.includes("MARINE")) return "Marine Fish-Only Care (from ₹2,499)";
  if (upper.includes("RELOCATION")) return "Aquarium Relocation (from ₹1,999)";
  if (upper.includes("AMC") || upper.includes("PLAN")) return "Monthly AMC Plan Consultation";
  if (upper.includes("DEEP")) return "Deep Clean & Overhaul (from ₹1,499)";
  return "Routine Maintenance (from ₹799)";
}

interface QuoteModalFormProps {
  initialService: string;
  initialTankType: string;
  initialTankSize: string;
  onClose: () => void;
}

function QuoteModalForm({
  initialService,
  initialTankType,
  initialTankSize,
  onClose,
}: QuoteModalFormProps) {
  const formId = useId();
  const [mode, setMode] = useState<"setup" | "maintenance">(() =>
    normalizeMode(initialService)
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState(BENGALURU_LOCALITIES[0]);
  const [preferredTime, setPreferredTime] = useState("Anytime (9 AM – 7:30 PM)");

  const [tankSize, setTankSize] = useState(initialTankSize || "3 FT");
  const [aquariumType, setAquariumType] = useState(() =>
    normalizeAquariumType(initialTankType || "Planted")
  );

  // Setup Specific Fields
  const [existingTankStatus, setExistingTankStatus] = useState("I need everything");
  const [needCabinet, setNeedCabinet] = useState("Yes");
  const [setupStyle, setSetupStyle] = useState("Nature Aquascape");
  const [budgetRange, setBudgetRange] = useState("₹25,000–₹50,000");

  // Maintenance Specific Fields
  const [maintenanceService, setMaintenanceService] = useState(() =>
    normalizeMaintenanceService(initialService)
  );
  const [tankCondition, setTankCondition] = useState("Moderate algae on glass/decor");
  const [serviceCadence, setServiceCadence] = useState("One-time visit");

  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const buildWhatsAppMessage = () => {
    if (mode === "setup") {
      return `Hi Creators Aquarium, I'd like a design consultation for a new custom aquarium setup in Bengaluru.
Name: ${name}
Area: ${locality}
Tank Size: ${tankSize}
Aquarium Type: ${aquariumType}
Tank Status: ${existingTankStatus}
Cabinet Required: ${needCabinet}
Preferred Style: ${setupStyle}
Approx Budget: ${budgetRange}
Preferred Contact Time: ${preferredTime}
${notes ? `Notes: ${notes}\n` : ""}I will share room/space photos here on WhatsApp.`;
    }
    return `Hi Creators Aquarium, I would like to request an aquarium maintenance quote in Bengaluru.
Name: ${name}
Area: ${locality}
Service: ${maintenanceService}
Tank Size: ${tankSize}
Aquarium Type: ${aquariumType}
Condition: ${tankCondition}
Frequency: ${serviceCadence}
Preferred Contact Time: ${preferredTime}
${notes ? `Notes: ${notes}\n` : ""}I will share photos of my tank here on WhatsApp.`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");

    if (!trimmedName) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (digits.length < 10) {
      setErrorMessage("Please provide a valid 10-digit WhatsApp or mobile number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: phone.trim(),
          locality,
          mode,
          service:
            mode === "setup"
              ? "New Turnkey Setup Consultation"
              : maintenanceService,
          tankSize,
          aquariumType,
          existingTankStatus: mode === "setup" ? existingTankStatus : undefined,
          needCabinet: mode === "setup" ? needCabinet : undefined,
          setupStyle: mode === "setup" ? setupStyle : undefined,
          budgetRange: mode === "setup" ? budgetRange : undefined,
          tankCondition: mode === "maintenance" ? tankCondition : undefined,
          serviceCadence: mode === "maintenance" ? serviceCadence : undefined,
          preferredTime,
          notes: notes.trim() || undefined,
          source:
            mode === "setup"
              ? "Modal (Setup Consultation)"
              : "Modal (Maintenance Quote)",
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        setErrorMessage(
          errBody.error || "Could not submit inquiry. Please use WhatsApp directly below."
        );
        setSubmitting(false);
        return;
      }
    } catch {
      // Allow WhatsApp dispatch even if network call fails
    }

    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-8 space-y-5">
        <div className="w-14 h-14 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center mx-auto text-[#15803D]">
          <CheckCircle2 className="w-7 h-7" />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-2xl font-serif text-[#0F172A] font-bold">
            Inquiry Saved — Send Photos on WhatsApp
          </h3>
          <p className="text-sm text-[#475569] max-w-sm mx-auto leading-relaxed">
            Thank you, {name}. Your {locality} inquiry has been logged. Tap below to open WhatsApp with your details pre-filled and attach space/tank photos.
          </p>
        </div>

        <div className="pt-2">
          <a
            href={getWhatsAppUrl(buildWhatsAppMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue to WhatsApp Chat</span>
          </a>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="text-xs text-[#64748B] hover:text-[#0F172A] transition-colors underline pt-2 block mx-auto cursor-pointer"
        >
          Close Window
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAF8] border border-[#DCE4DF] text-xs text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/15 transition-colors placeholder-[#94A3B8]";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="space-y-1.5 pr-8">
        <span className="text-[11px] uppercase font-bold tracking-[0.14em] text-[#15803D] block">
          CREATORS AQUARIUM · BENGALURU
        </span>
        <h2
          id={`${formId}-title`}
          className="text-2xl font-serif font-bold text-[#0F172A]"
        >
          {mode === "setup"
            ? "New Aquarium Design Consultation"
            : "Schedule Aquarium Maintenance"}
        </h2>
        <p className="text-xs text-[#475569]">
          {mode === "setup"
            ? "Share your space vision. We design, source, build, and install the complete aquarium."
            : "Upfront itemized quotes for freshwater, planted, and marine fish-only systems."}
        </p>
      </div>

      {/* Mode Selector Toggle */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#EFF4F1] border border-[#DCE4DF]">
        <button
          type="button"
          onClick={() => setMode("setup")}
          className={`py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            mode === "setup"
              ? "bg-[#15803D] text-white shadow-sm"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>New Setup</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("maintenance")}
          className={`py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            mode === "maintenance"
              ? "bg-[#15803D] text-white shadow-sm"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          <Wrench className="w-3.5 h-3.5" />
          <span>Maintenance</span>
        </button>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium"
        >
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${formId}-name`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
            >
              Your Name <span className="text-[#15803D]">*</span>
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
              className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
            >
              WhatsApp Number <span className="text-[#15803D]">*</span>
            </label>
            <input
              id={`${formId}-phone`}
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile number"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${formId}-locality`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
            >
              Bengaluru Locality <span className="text-[#15803D]">*</span>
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
              htmlFor={`${formId}-time`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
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

        {/* Shared Tank Size & Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-[#DCE4DF]">
          <div>
            <label
              htmlFor={`${formId}-size`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
            >
              Tank Size
            </label>
            <select
              id={`${formId}-size`}
              value={tankSize}
              onChange={(e) => setTankSize(e.target.value)}
              className={inputClass}
            >
              <option value="1 FT">1 FT (Nano Desktop)</option>
              <option value="2 FT">2 FT (Compact Home · 60–80L)</option>
              <option value="3 FT">3 FT (Living Room · 120–160L)</option>
              <option value="4 FT">4 FT (Statement Display · 200–280L)</option>
              <option value="5 FT">5 FT (Large Format)</option>
              <option value="6 FT">6 FT (Oversized Luxury)</option>
              <option value="CUSTOM">Custom / Commercial</option>
            </select>
          </div>

          <div>
            <label
              htmlFor={`${formId}-type`}
              className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
            >
              Aquarium Type
            </label>
            <select
              id={`${formId}-type`}
              value={aquariumType}
              onChange={(e) => setAquariumType(e.target.value)}
              className={inputClass}
            >
              <option value="Freshwater">Freshwater Community</option>
              <option value="Planted">Planted Nature Aquascape</option>
              <option value="Cichlid Biotope">Cichlid Biotope</option>
              <option value="Marine Fish-Only">Marine Fish-Only (Saltwater)</option>
            </select>
          </div>
        </div>

        {/* Dynamic Fields for Mode A: NEW SETUP */}
        {mode === "setup" && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor={`${formId}-status`}
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
                >
                  Do you have a tank?
                </label>
                <select
                  id={`${formId}-status`}
                  value={existingTankStatus}
                  onChange={(e) => setExistingTankStatus(e.target.value)}
                  className={inputClass}
                >
                  <option value="I need everything">I need everything (Turnkey)</option>
                  <option value="I already have the tank">
                    I have the tank, need equipment/scape
                  </option>
                  <option value="I have tank and equipment">
                    I have tank + equipment, need setup
                  </option>
                  <option value="I need redesign / upgrade">
                    I need a redesign / upgrade
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${formId}-cabinet`}
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
                >
                  Need Cabinet / Stand?
                </label>
                <select
                  id={`${formId}-cabinet`}
                  value={needCabinet}
                  onChange={(e) => setNeedCabinet(e.target.value)}
                  className={inputClass}
                >
                  <option value="Yes">Yes, custom cabinet required</option>
                  <option value="No">No, existing reinforced furniture</option>
                  <option value="Not sure">Not sure, need assessment</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor={`${formId}-style`}
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
                >
                  Preferred Style
                </label>
                <select
                  id={`${formId}-style`}
                  value={setupStyle}
                  onChange={(e) => setSetupStyle(e.target.value)}
                  className={inputClass}
                >
                  <option value="Nature Aquascape">
                    Nature Aquascape (Stone / Driftwood)
                  </option>
                  <option value="Minimal Clean">Minimal Clean Display</option>
                  <option value="Dense Dutch Planted">Lush Stem Planted Layout</option>
                  <option value="Cichlid Biotope">Rocky Cichlid Biotope</option>
                  <option value="Marine FOWLR">Marine Fish-Only (Rockwork)</option>
                  <option value="Custom Vision">Custom Architectural Concept</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${formId}-budget`}
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
                >
                  Approximate Budget (Optional)
                </label>
                <select
                  id={`${formId}-budget`}
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className={inputClass}
                >
                  <option value="Under ₹25,000">Under ₹25,000</option>
                  <option value="₹25,000–₹50,000">₹25,000–₹50,000</option>
                  <option value="₹50,000–₹1,00,000">₹50,000–₹1,00,000</option>
                  <option value="₹1,00,000+">₹1,00,000+</option>
                  <option value="Not sure">Not sure, quote recommended specs</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Fields for Mode B: MAINTENANCE */}
        {mode === "maintenance" && (
          <div className="space-y-3.5">
            <div>
              <label
                htmlFor={`${formId}-mservice`}
                className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
              >
                Service Requested
              </label>
              <select
                id={`${formId}-mservice`}
                value={maintenanceService}
                onChange={(e) => setMaintenanceService(e.target.value)}
                className={inputClass}
              >
                <option value="Routine Maintenance (from ₹799)">
                  Routine Maintenance (from ₹799)
                </option>
                <option value="Deep Clean & Overhaul (from ₹1,499)">
                  Deep Clean & Overhaul (from ₹1,499)
                </option>
                <option value="Planted Care & Trimming (from ₹1,499)">
                  Planted Care & Trimming (from ₹1,499)
                </option>
                <option value="Marine Fish-Only Care (from ₹2,499)">
                  Marine Fish-Only Care (from ₹2,499)
                </option>
                <option value="Aquarium Relocation (from ₹1,999)">
                  Aquarium Relocation (from ₹1,999)
                </option>
                <option value="Monthly AMC Plan Consultation">
                  Monthly AMC Plan Consultation
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor={`${formId}-condition`}
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
                >
                  Current Condition
                </label>
                <select
                  id={`${formId}-condition`}
                  value={tankCondition}
                  onChange={(e) => setTankCondition(e.target.value)}
                  className={inputClass}
                >
                  <option value="Normal routine upkeep">
                    Normal routine upkeep needed
                  </option>
                  <option value="Moderate algae on glass/decor">
                    Moderate algae on glass/decor
                  </option>
                  <option value="Heavy algae / cloudy water">
                    Heavy algae / cloudy water overhaul
                  </option>
                  <option value="Filter clogged / equipment noise">
                    Filter clogged / equipment noise
                  </option>
                  <option value="Recently moved / needs restart">
                    Recently moved / needs restart
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${formId}-cadence`}
                  className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
                >
                  Preferred Frequency
                </label>
                <select
                  id={`${formId}-cadence`}
                  value={serviceCadence}
                  onChange={(e) => setServiceCadence(e.target.value)}
                  className={inputClass}
                >
                  <option value="One-time visit">One-time visit</option>
                  <option value="Standard AMC (2 visits/mo)">
                    Standard AMC (2 visits/month)
                  </option>
                  <option value="Essential AMC (1 visit/mo)">
                    Essential AMC (1 visit/month)
                  </option>
                  <option value="Weekly care (Commercial)">
                    Weekly care (Commercial SLA)
                  </option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Notes */}
        <div>
          <label
            htmlFor={`${formId}-notes`}
            className="block text-[11px] uppercase tracking-wider font-semibold text-[#475569] mb-1"
          >
            Notes & Space Details (Optional)
          </label>
          <textarea
            id={`${formId}-notes`}
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              mode === "setup"
                ? "Describe room placement, space dimensions, or fish you want to keep..."
                : "Mention filter issues, algae challenges, or preferred visiting days..."
            }
            className={inputClass}
          />
        </div>

        {/* WhatsApp Photo Guidance */}
        <div className="p-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46] flex items-center gap-2.5">
          <MessageCircle className="w-4 h-4 text-[#15803D] flex-shrink-0" />
          <span>
            After submitting, you can share photos of your room or tank directly on WhatsApp for an exact itemized estimate.
          </span>
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-4 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending Inquiry...</span>
              </>
            ) : (
              <>
                <MessageCircle className="w-4 h-4" />
                <span>
                  {mode === "setup"
                    ? "Submit & Continue on WhatsApp"
                    : "Request Maintenance Quote"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        <div className="text-center text-[11px] text-[#64748B]">
          Upfront quote confirmed before service · Call:{" "}
          <strong className="text-[#0F172A]">{BRAND.phoneDisplay}</strong>
        </div>
      </form>
    </div>
  );
}

export function QuoteModal() {
  const {
    isOpen,
    modalKey,
    closeQuoteModal,
    selectedService,
    selectedTankType,
    selectedTankSize,
  } = useQuoteModal();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuoteModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeQuoteModal]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0B1F2A]/65 backdrop-blur-sm"
      onClick={closeQuoteModal}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white border border-[#DCE4DF] rounded-2xl shadow-2xl p-6 sm:p-8 text-[#0F172A]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeQuoteModal}
          className="absolute top-5 right-5 p-2 rounded-lg bg-[#F8FAF8] border border-[#DCE4DF] text-[#64748B] hover:text-[#0F172A] hover:border-[#15803D]/50 transition-colors cursor-pointer"
          aria-label="Close quote modal"
        >
          <X className="w-4 h-4" />
        </button>

        <QuoteModalForm
          key={modalKey}
          initialService={selectedService}
          initialTankType={selectedTankType}
          initialTankSize={selectedTankSize}
          onClose={closeQuoteModal}
        />
      </div>
    </div>
  );
}
