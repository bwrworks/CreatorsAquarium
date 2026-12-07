import React from "react";
import Image from "next/image";

export default function Loading() {
  return (
    <div className="min-h-[60vh] w-full flex flex-col items-center justify-center bg-[#F8FAF8] py-20">
      <div className="flex flex-col items-center space-y-4">
        <div className="relative w-44 aspect-[751/665] animate-pulse">
          <Image
            src="/brand/logo-horizontal-light.png"
            alt="Creators Aquarium Loading"
            fill
            sizes="176px"
            className="object-contain"
            priority
          />
        </div>
        <span className="text-[11px] tracking-[0.2em] font-semibold text-[#64748B] uppercase">
          Loading...
        </span>
      </div>
    </div>
  );
}
