"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";

interface BeforeAfterSliderProps {
  beforeImage?: string;
  afterImage?: string;
  beforeAlt?: string;
  afterAlt?: string;
}

export function BeforeAfterSlider({
  beforeImage = "/images/before-cleaning.jpg",
  afterImage = "/images/after-cleaning.jpg",
  beforeAlt = "Aquarium with algae and cloudy water before maintenance",
  afterAlt = "Aquarium crystal clean and thriving after Creators maintenance",
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  useEffect(() => {
    const stopDragging = () => {
      isDragging.current = false;
    };
    window.addEventListener("mouseup", stopDragging);
    window.addEventListener("touchend", stopDragging);
    return () => {
      window.removeEventListener("mouseup", stopDragging);
      window.removeEventListener("touchend", stopDragging);
    };
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    handleMove(e.clientX);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    handleMove(e.touches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPos((prev) => Math.max(5, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPos((prev) => Math.min(95, prev + 5));
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div
        ref={containerRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#DCE4DF] select-none bg-[#0B1F2A] cursor-ew-resize shadow-lg"
      >
        {/* AFTER Image */}
        <div className="absolute inset-0">
          <Image
            src={afterImage}
            alt={afterAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
          <div className="absolute top-3.5 right-3.5 z-10 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-sm border border-[#A7F3D0] text-[11px] font-bold tracking-wide uppercase text-[#15803D] shadow-sm">
            After Creators Care
          </div>
        </div>

        {/* BEFORE Image */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <Image
            src={beforeImage}
            alt={beforeAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover pointer-events-none"
          />
          <div className="absolute top-3.5 left-3.5 z-10 px-3 py-1.5 rounded-lg bg-[#0B1F2A]/90 backdrop-blur-sm border border-slate-700 text-[11px] font-bold tracking-wide uppercase text-white shadow-sm">
            Before Maintenance
          </div>
        </div>

        {/* Divider Line & Accessible Handle */}
        <div
          className="absolute top-0 bottom-0 w-[3px] bg-white z-20 flex items-center justify-center pointer-events-none shadow-[0_0_12px_rgba(15,23,42,0.5)]"
          style={{ left: `${sliderPos}%` }}
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label="Before and after comparison slider"
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={Math.round(sliderPos)}
            onKeyDown={onKeyDown}
            className="w-10 h-10 rounded-full bg-white border-2 border-[#15803D] flex items-center justify-center text-[#15803D] shadow-lg pointer-events-auto focus:outline-none focus:ring-4 focus:ring-[#15803D]/30"
          >
            <div className="flex items-center gap-1">
              <span className="w-0.5 h-3.5 bg-[#15803D] rounded-full" />
              <span className="w-0.5 h-3.5 bg-[#15803D] rounded-full" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 text-center text-xs text-[#64748B]">
        Drag or use arrow keys to inspect algae removal, glass clarity, and plant recovery
      </div>
    </div>
  );
}
