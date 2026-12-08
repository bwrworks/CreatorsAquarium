import React from "react";
import Image from "next/image";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]">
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

        <div className="w-36 h-[2px] bg-neutral-800 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full animate-progress-shimmer" />
        </div>
      </div>
    </div>
  );
}
