import React from "react";
import { Check, FileText, Droplets, Gauge, ShieldCheck, Thermometer } from "lucide-react";

export function ServiceReportCard() {
  const parameters = [
    { label: "Water Temperature", value: "25.2°C", target: "24°C–26°C", icon: Thermometer },
    { label: "Acidity (pH)", value: "6.8", target: "6.5–7.2", icon: Droplets },
    { label: "Total Dissolved Solids (TDS)", value: "180 ppm", target: "150–220 ppm", icon: Gauge },
    { label: "Ammonia (NH₃/NH₄+)", value: "0.0 ppm", target: "0.0 ppm", icon: ShieldCheck },
    { label: "Nitrate (NO₃-)", value: "< 10 ppm", target: "< 20 ppm", icon: Droplets },
  ];

  const checklist = [
    { item: "Mechanical Filter Media Rinse" },
    { item: "Biological Sintered Glass Media Rinse" },
    { item: "Substrate Vacuum & Debris Siphoned" },
    { item: "Algae Scrubbed & Glass Detailed" },
    { item: "Aquatic Plant Trimming & Shaping" },
    { item: "CO₂ Diffuser Cleaned & Rate Checked" },
    { item: "Heater & Lighting Timers Calibrated" },
    { item: "Water Dechlorinated & Minerals Balanced" },
  ];

  return (
    <div className="relative rounded-2xl border border-[#DCE4DF] bg-white p-6 sm:p-8 max-w-3xl mx-auto shadow-lg text-[#0F172A]">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFF4F1] pb-5 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-block w-2 h-2 rounded-full bg-[#15803D]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
              SAMPLE DIGITAL SERVICE REPORT
            </span>
          </div>
          <h3 className="text-xl font-serif text-[#0F172A] font-bold">
            Water Quality &amp; Maintenance Log
          </h3>
          <p className="text-xs text-[#64748B]">
            Sent directly to your WhatsApp after every standard &amp; AMC visit
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-[#EFF4F1] border border-[#DCE4DF] text-[11px] text-[#0284C7] font-mono font-semibold">
          Ref: CA-BLR-SMPL
        </div>
      </div>

      {/* Tank Meta */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#F8FAF8] border border-[#DCE4DF] mb-6 text-xs">
        <div>
          <span className="block text-[#64748B] uppercase tracking-wider text-[10px] font-semibold">
            Aquarium System
          </span>
          <span className="font-bold text-[#0F172A]">3 ft Planted Nature Aquarium</span>
        </div>
        <div>
          <span className="block text-[#64748B] uppercase tracking-wider text-[10px] font-semibold">
            Coverage Area
          </span>
          <span className="font-bold text-[#0F172A]">Bengaluru</span>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <span className="block text-[#64748B] uppercase tracking-wider text-[10px] font-semibold">
            Service Protocol
          </span>
          <span className="font-bold text-[#0F172A]">Creators Standard SOP</span>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
        {/* Water Parameters */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.12em] text-[#0F172A] font-bold mb-3 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#0284C7]" />
            Water Parameters Tested
          </h4>
          <div className="space-y-2">
            {parameters.map((p, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-lg bg-[#F8FAF8] border border-[#DCE4DF] text-xs"
              >
                <div className="flex items-center gap-2">
                  <p.icon className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span className="text-[#475569] font-medium">{p.label}</span>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-[#15803D]">{p.value}</span>
                  <span className="block text-[9px] text-[#64748B]">Target: {p.target}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inspection Checklist */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.12em] text-[#0F172A] font-bold mb-3 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#15803D]" />
            Completed Service Checklist
          </h4>
          <div className="space-y-2">
            {checklist.map((c, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F8FAF8] border border-[#DCE4DF] text-xs"
              >
                <div className="w-4 h-4 rounded-full bg-[#ECFDF5] border border-[#15803D] flex items-center justify-center flex-shrink-0">
                  <Check className="w-2.5 h-2.5 text-[#15803D]" />
                </div>
                <span className="truncate font-medium text-[#334155]">{c.item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Status */}
      <div className="pt-4 border-t border-[#EFF4F1] flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
        <span>
          Service Status: <strong className="text-[#15803D] font-bold">Completed &amp; Logged</strong>
        </span>
        <span className="text-[11px] italic">Delivered via WhatsApp Summary</span>
      </div>
    </div>
  );
}
