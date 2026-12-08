"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export function PageLoader() {
  const [mounted, setMounted] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let unmountTimer: ReturnType<typeof setTimeout> | undefined;
    const timer = setTimeout(() => {
      setVisible(false);
      unmountTimer = setTimeout(() => {
        setMounted(false);
      }, 500);
    }, 650);

    return () => {
      clearTimeout(timer);
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-500 ease-out select-none ${
        visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!visible}
    >
      <div className="relative flex flex-col items-center space-y-6">
        <div className="relative w-52 sm:w-64 aspect-[751/665] animate-logo-pulse">
          <Image
            src="/brand/logo-clean.png"
            alt="Creators Aquarium"
            fill
            sizes="256px"
            className="object-contain"
            priority
          />
        </div>

        <div className="w-36 sm:w-44 h-[2px] bg-neutral-800 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full animate-progress-shimmer" />
        </div>
      </div>
    </div>
  );
}
