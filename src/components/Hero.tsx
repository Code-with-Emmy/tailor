import { ArrowUpRight } from "lucide-react";
import { BrandConfig } from "@/lib/brands";

interface HeroProps {
  brand: BrandConfig;
}

export default function Hero({ brand }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[86vh] lg:min-h-[92vh] w-full flex items-center overflow-hidden bg-[#0A2611]"
    >
      {/* Background Photograph */}
      <img
        src="/images/hero-farm.jpg"
        alt="Farmers harvesting sustainable crops for B2B distribution"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
      />

      {/* Gradient Scrim for Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/40 to-[#0A2611]/85"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0A2611] via-transparent to-black/45"
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-28 pb-20">
        <div className="lg:ml-[40%] max-w-xl">
          {/* Eyebrow Glass Pill */}
          <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm text-xs font-medium tracking-wide text-white/95 mb-6">
            {brand.badge}
          </span>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-white leading-[1.08] tracking-[-0.02em]">
            {brand.heroTitle}
          </h1>

          {/* Supporting Copy */}
          <p className="mt-5 text-sm sm:text-base text-white/85 leading-relaxed max-w-md">
            {brand.heroSubtitle}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#catalog"
              className="group inline-flex items-center gap-3.5 bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-sm font-semibold pl-6 pr-2 py-2 rounded-full transition-colors duration-200 shadow-lg shadow-black/20"
            >
              <span>{brand.primaryCta}</span>
              <span className="w-8 h-8 rounded-full bg-[#0A2611] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>

            <a
              href="#about"
              className="inline-flex items-center px-5 py-3 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-xs sm:text-sm font-medium text-white transition-colors"
            >
              How the Pilot Works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
