import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  image = "/images/video-terraces.jpg",
  ctaLabel,
  ctaHref,
}: PageHeaderProps) {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 bg-[#0A2611] overflow-hidden">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0A2611]/80 via-[#0A2611]/85 to-[#0A2611]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-xs font-medium tracking-wide text-[#D4F34A] mb-5">
          {eyebrow}
        </span>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-normal uppercase tracking-tight text-white leading-[1.08] max-w-3xl">
            {title}
          </h1>

          <div className="max-w-md space-y-5">
            <p className="text-sm sm:text-base text-[#9EB3A3] leading-relaxed">
              {subtitle}
            </p>
            {ctaLabel && ctaHref && (
              <Link
                href={ctaHref}
                className="group inline-flex items-center gap-3 bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-xs sm:text-sm font-semibold pl-5 pr-1.5 py-1.5 rounded-full transition-colors"
              >
                <span>{ctaLabel}</span>
                <span className="w-7 h-7 rounded-full bg-[#0A2611] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
