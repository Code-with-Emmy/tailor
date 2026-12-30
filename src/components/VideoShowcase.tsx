"use client";

import { useState, useEffect } from "react";
import { Play, X, Sprout, Droplets, Cpu } from "lucide-react";

export default function VideoShowcase() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  return (
    <section
      id="farms"
      className="bg-[#F6F7F5] text-[#0C140E] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-normal uppercase tracking-tight leading-[1.12] max-w-xl">
            Where Technology Meets the Roots of Nature
          </h2>
          <p className="text-sm text-[#5A665D] max-w-xs leading-relaxed">
            Harnessing the power of modern tools to nurture crops, support
            farmers, and protect the earth we all depend on.
          </p>
        </div>

        {/* Wide Aerial Media Frame */}
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label="Play Verdanta farm showcase"
          className="mt-10 sm:mt-14 relative block w-full aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden group cursor-pointer shadow-xl shadow-black/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4F34A]"
        >
          <img
            src="/images/video-terraces.jpg"
            alt="Aerial view of emerald terraced rice fields"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors duration-300"
            aria-hidden="true"
          />

          {/* Centered Glass Play Button */}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/70 flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D4F34A] group-hover:text-[#0A2611] group-hover:border-[#D4F34A]">
              <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" />
            </span>
          </span>
        </button>
      </div>

      {/* Interactive Field Tour Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Verdanta Smart Farm Tour"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-3xl overflow-hidden bg-[#0A2611] border border-white/15 shadow-2xl text-white"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src="/images/video-terraces.jpg"
                alt="Verdanta aerial farm telemetry preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2611] via-[#0A2611]/30 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4F34A] text-[#0A2611] text-xs font-semibold">
                  Field Film Preview
                </span>
                <h3 className="mt-2.5 text-xl sm:text-2xl font-medium">
                  Inside Verdanta&apos;s Connected Terraces
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <Droplets className="w-5 h-5 text-[#D4F34A]" />
                <div className="mt-2.5 text-sm font-medium">40% Less Water</div>
                <p className="mt-1 text-xs text-[#9EB3A3] leading-relaxed">
                  Moisture-guided drip valves irrigate only when roots signal need.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <Cpu className="w-5 h-5 text-[#D4F34A]" />
                <div className="mt-2.5 text-sm font-medium">Live AI Telemetry</div>
                <p className="mt-1 text-xs text-[#9EB3A3] leading-relaxed">
                  Solar soil nodes stream nutrient &amp; micro-climate data in real time.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <Sprout className="w-5 h-5 text-[#D4F34A]" />
                <div className="mt-2.5 text-sm font-medium">Soil-First Yields</div>
                <p className="mt-1 text-xs text-[#9EB3A3] leading-relaxed">
                  Regenerative cover-cropping boosts organic carbon every season.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
