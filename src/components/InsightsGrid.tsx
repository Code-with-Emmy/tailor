import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ARTICLES } from "@/lib/content";

export default function InsightsGrid() {
  return (
    <section
      id="insights"
      className="bg-[#0A2611] text-white py-20 sm:py-28 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-normal uppercase tracking-tight leading-[1.12] max-w-xl">
            Smart Farming Insights &amp; Innovations
          </h2>
          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-sm text-[#9EB3A3] max-w-xs leading-relaxed lg:text-right">
              Harnessing modern tools to nurture crops, support farmers, and
              streamline distributor supply chains.
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4F34A] hover:underline"
            >
              <span>View all stories</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 2x2 Editorial Card Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-8 gap-y-10 sm:gap-y-12">
          {ARTICLES.map((item) => (
            <Link
              key={item.slug}
              href={`/blog/${item.slug}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#113219]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/90">
                  {item.tag}
                </span>
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-[#D4F34A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#9EB3A3] leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 mt-0.5 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/70 group-hover:bg-[#D4F34A] group-hover:border-[#D4F34A] group-hover:text-[#0A2611] transition-all"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
