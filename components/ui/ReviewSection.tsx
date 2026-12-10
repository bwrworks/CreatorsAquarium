import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function BuildCaseStudies() {
  const studies = [
    {
      title: "Dragon Stone Canyon: Hardscape to Planted Finish",
      tag: "Two-Stage Aquascape Build",
      beforeImg: "/images/scapes/dragon-stone-valley-hardscape.jpg",
      afterImg: "/images/scapes/dragon-stone-canyon-planted.jpg",
      brief:
        "Create a symmetrical Ohko dragon stone valley with a clean central sand path, then introduce dense stem planting and CO₂ balancing.",
      outcome:
        "Clear central canyon contrast, CO₂ drop-checker balanced at optimal levels, and stable schooling cardinal tetras.",
    },
    {
      title: "Moss Mountain Forest Scape",
      tag: "Rimless Planted Setup",
      afterImg: "/images/scapes/moss-mountain-planted-aquascape.jpg",
      brief:
        "Build a vertical moss-covered rock scape with lush foreground carpet and gentle surface agitation for nano fish and cherry shrimp.",
      outcome:
        "Zero cloudiness, thriving epiphytic moss across multi-peak stonework, and balanced schooling activity.",
    },
  ];

  return (
    <section id="builds" className="py-12 lg:py-14 border-b border-neutral-200 bg-white">
      <div className="w-full px-4 sm:px-8 lg:px-14 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
              BUILD BREAKDOWNS
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
              How Our Aquariums Come Together
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600">
              Visual breakdown from initial rockwork &amp; substrate grading to final planted balance.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A] hover:underline uppercase tracking-wider"
          >
            <span>See All 7 Photos</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {studies.map((study) => (
            <div
              key={study.title}
              className="rounded-2xl bg-neutral-50 border border-neutral-200 p-6 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded bg-[#0A0A0A] text-white text-[10px] font-bold uppercase tracking-wider">
                  {study.tag}
                </span>
              </div>

              {study.beforeImg ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-neutral-200 bg-black">
                    <Image
                      src={study.beforeImg}
                      alt={`${study.title} hardscape stage`}
                      fill
                      sizes="(max-width: 640px) 100vw, 360px"
                      className="object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-white/95 text-[10px] font-bold uppercase text-[#0A0A0A]">
                      Stage 1 · Hardscape
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-neutral-200 bg-black">
                    <Image
                      src={study.afterImg}
                      alt={`${study.title} planted stage`}
                      fill
                      sizes="(max-width: 640px) 100vw, 360px"
                      className="object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#0A0A0A] text-[10px] font-bold uppercase text-white">
                      Stage 2 · Planted
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-neutral-200 bg-black">
                  <Image
                    src={study.afterImg}
                    alt={study.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-serif text-[#0A0A0A] font-bold">
                  {study.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  <strong className="text-[#0A0A0A]">Brief:</strong> {study.brief}
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  <strong className="text-[#0A0A0A]">Outcome:</strong> {study.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
