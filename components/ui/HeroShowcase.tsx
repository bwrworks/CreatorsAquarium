"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import type { GalleryItem } from "@/lib/data/gallery";

interface HeroShowcaseProps {
  items: GalleryItem[];
}

const STORAGE_KEY = "ca_hero_scape_idx";

export function HeroShowcase({ items }: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const rafId = window.requestAnimationFrame(() => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        const prev = stored !== null ? parseInt(stored, 10) : 0;
        const next = Number.isNaN(prev) ? 1 % items.length : (prev + 1) % items.length;
        window.localStorage.setItem(STORAGE_KEY, String(next));
        setActiveIndex(next);
      } catch {
        setActiveIndex(Math.floor(Math.random() * items.length));
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [items.length]);

  const featured = items[activeIndex] || items[0];
  const thumbnails = [1, 2, 3]
    .map((offset) => {
      const idx = (activeIndex + offset) % items.length;
      return { item: items[idx], idx };
    })
    .filter(({ item }) => Boolean(item));

  return (
    <div className="lg:col-span-6 space-y-3">
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-neutral-200 bg-black shadow-xl">
        <Image
          key={featured.id}
          src={featured.image}
          alt={featured.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 760px"
          className="object-cover transition-opacity duration-300"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#0A0A0A] shadow-xs">
          Creators Build Photo
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
          <div className="min-w-0">
            <span className="text-[10px] uppercase tracking-wider text-neutral-300 font-bold block truncate">
              {featured.tankSpec}
            </span>
            <span className="font-serif text-sm sm:text-lg font-bold block truncate">
              {featured.title}
            </span>
          </div>
          <Link
            href="/gallery"
            className="px-3 py-1.5 rounded-lg bg-white hover:bg-neutral-200 text-[#0A0A0A] text-[11px] font-bold transition-colors flex-shrink-0"
          >
            All Builds →
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {thumbnails.map(({ item, idx }) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-neutral-200 hover:border-[#0A0A0A] bg-black cursor-pointer transition-colors"
            aria-label={`Preview ${item.title}`}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 33vw, 240px"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
