import React from "react";
import { Check, FileText, Droplets, Gauge, ShieldCheck, Thermometer } from "lucide-react";

export function ServiceReportCard() {
  const parameters = [
    { label: "Water Temperature", value: "25.2°C", target: "24°C–26°C", icon: Thermometer },
    { label: "Acidity (pH)", value: "6.8", target: "6.5–7.2", icon: Droplets },
    { label: "Carbonate Hardness (KH)", value: "4 dKH", target: "3–6 dKH (CO₂ Planted)", icon: Droplets },
    { label: "Total Dissolved Solids (TDS)", value: "180 ppm", target: "150–220 ppm", icon: Gauge },
    { label: "Ammonia (NH₃/NH₄+)", value: "0.0 ppm", target: "0.0 ppm", icon: ShieldCheck },
    { label: "Nitrate (NO₃-)", value: "< 10 ppm", target: "< 20 ppm", icon: Droplets },
  ];

  const checklist = [
    { item: "Mechanical Filter Media Rinse (in tank water)" },
    { item: "Biological Sintered Glass Media Rinse" },
    { item: "Substrate Vacuum & Debris Siphoned" },
    { item: "Algae Scrubbed & Glass Detailed" },
    { item: "Aquatic Plant Trimming & Shaping" },
    { item: "CO₂ Diffuser Cleaned & Rate Checked" },
    { item: "Heater & Lighting Timers Calibrated" },
    { item: "Water Dechlorinated & Minerals Balanced" },
  ];

  return (
    <div id="sample-report" className="relative rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 w-full shadow-md text-[#0A0A0A]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-5 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-block w-2 h-2 rounded-full bg-[#0A0A0A]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-600">
              SAMPLE DIGITAL SERVICE REPORT
            </span>
          </div>
          <h3 className="text-xl font-serif text-[#0A0A0A] font-bold">
            Water Quality &amp; Maintenance Log
          </h3>
          <p className="text-xs text-neutral-500">
            Sent directly to your WhatsApp after every standard &amp; AMC visit
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-neutral-100 border border-neutral-200 text-[11px] text-[#0A0A0A] font-mono font-semibold">
          Ref: CA-BLR-SMPL
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-neutral-50 border border-neutral-200 mb-6 text-xs">
        <div>
          <span className="block text-neutral-500 uppercase tracking-wider text-[10px] font-semibold">
            Aquarium System
          </span>
          <span className="font-bold text-[#0A0A0A]">3 ft Planted Nature Aquarium</span>
        </div>
        <div>
          <span className="block text-neutral-500 uppercase tracking-wider text-[10px] font-semibold">
            Coverage Area
          </span>
          <span className="font-bold text-[#0A0A0A]">Bengaluru</span>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <span className="block text-neutral-500 uppercase tracking-wider text-[10px] font-semibold">
            Service Protocol
          </span>
          <span className="font-bold text-[#0A0A0A]">Creators Standard SOP</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
        <div>
          <h4 className="text-xs uppercase tracking-[0.12em] text-[#0A0A0A] font-bold mb-3 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#0A0A0A]" />
            Water Parameters Tested
          </h4>
          <div className="space-y-2">
            {parameters.map((p, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <p.icon className="w-3.5 h-3.5 text-neutral-700 flex-shrink-0" />
                  <span className="text-neutral-600 font-medium truncate">{p.label}</span>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <span className="font-mono font-bold text-[#0A0A0A]">{p.value}</span>
                  <span className="block text-[9px] text-neutral-500">Target: {p.target}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.12em] text-[#0A0A0A] font-bold mb-3 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#0A0A0A]" />
            Completed Service Checklist
          </h4>
          <div className="space-y-2">
            {checklist.map((c, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-neutral-50 border border-neutral-200 text-xs"
              >
                <div className="w-4 h-4 rounded-full bg-[#0A0A0A] flex items-center justify-center flex-shrink-0">
                  <Check className="w-2.5 h-2.5 text-white" />
                </div>
                <span className="truncate font-medium text-neutral-700">{c.item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
        <span>
          Service Status: <strong className="text-[#0A0A0A] font-bold">Completed &amp; Logged</strong>
        </span>
        <span className="text-[11px] italic">Delivered via WhatsApp Summary</span>
      </div>
    </div>
  );
}
