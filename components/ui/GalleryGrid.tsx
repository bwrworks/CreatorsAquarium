"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Compass } from "lucide-react";
import { GalleryItem } from "@/lib/data/gallery";
import { useQuoteModal } from "@/components/context/QuoteModalContext";

interface GalleryGridProps {
  items: GalleryItem[];
}

export function GalleryGrid({ items }: GalleryGridProps) {
  const { openQuoteModal } = useQuoteModal();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Planted", "Freshwater", "Hardscape"];

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeCategory === cat
                ? "bg-[#0A0A0A] text-white shadow-xs"
                : "bg-white hover:bg-neutral-100 text-neutral-600 hover:text-[#0A0A0A] border border-neutral-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group rounded-2xl bg-white border border-neutral-200 hover:border-[#0A0A0A] shadow-xs hover:shadow-lg overflow-hidden flex flex-col transition-all duration-300"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 480px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm border border-neutral-200 text-[10px] uppercase font-bold text-[#0A0A0A] shadow-xs">
                {item.category}
              </div>
            </div>

            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-neutral-500">
                  <Compass className="w-3.5 h-3.5 text-[#0A0A0A]" />
                  <span className="font-semibold text-[#0A0A0A]">{item.scope}</span>
                  <span className="text-neutral-300">·</span>
                  <span className="font-mono text-[10px] text-neutral-500">{item.tankSpec}</span>
                </div>
                <h2 className="text-lg font-serif text-[#0A0A0A] font-bold">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal(
                      `NEW SETUP: ${item.title}`,
                      item.category === "Freshwater" ? "Freshwater" : "Planted"
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A] hover:underline transition-colors uppercase tracking-wider cursor-pointer"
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
