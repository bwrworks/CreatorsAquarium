"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Compass, CheckCircle2 } from "lucide-react";
import { GalleryItem } from "@/lib/data/gallery";
import { useQuoteModal } from "@/components/context/QuoteModalContext";

interface GalleryGridProps {
  items: GalleryItem[];
}

export function GalleryGrid({ items }: GalleryGridProps) {
  const { openQuoteModal } = useQuoteModal();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Planted", "Freshwater", "Setup", "Maintenance", "Process"];

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#DCE4DF] pb-5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeCategory === cat
                ? "bg-[#15803D] text-white shadow-xs"
                : "bg-white hover:bg-[#EFF4F1] text-[#475569] hover:text-[#0F172A] border border-[#DCE4DF]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group rounded-2xl bg-white border border-[#DCE4DF] hover:border-[#15803D]/50 shadow-sm hover:shadow-lg overflow-hidden flex flex-col transition-all duration-300"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1F2A]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm border border-[#DCE4DF] text-[10px] uppercase font-bold text-[#0F172A] shadow-xs">
                {item.category}
              </div>
              {item.isClientBuild && (
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#15803D]/95 backdrop-blur-sm text-[10px] uppercase font-bold text-white flex items-center gap-1 shadow-xs">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Client Build</span>
                </div>
              )}
            </div>

            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
                  <Compass className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span className="font-semibold text-[#0284C7]">{item.scope}</span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span className="font-mono text-[10px] text-[#64748B]">{item.tankSpec}</span>
                </div>
                <h3 className="text-lg font-serif text-[#0F172A] font-bold group-hover:text-[#15803D] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFF4F1]">
                <button
                  type="button"
                  onClick={() => openQuoteModal(`NEW SETUP: ${item.title}`, item.category === "Freshwater" ? "Freshwater" : "Planted")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] hover:text-[#166534] transition-colors uppercase tracking-wider cursor-pointer"
                >
                  <span>Build Similar Tank</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
