import { BrandConfig } from "@/lib/brands";

interface ImpactSectionProps {
  brand: BrandConfig;
}

export default function ImpactSection({ brand }: ImpactSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#0A2611] text-white py-20 sm:py-28 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-normal uppercase tracking-tight leading-[1.12] max-w-xl">
            {brand.aboutHeadline}
          </h2>
          <p className="text-sm text-[#9EB3A3] max-w-xs leading-relaxed">
            {brand.aboutSubtitle}
          </p>
        </div>

        {/* Asymmetric 3-Column Content */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Portrait Image 1 */}
          <div className="lg:col-span-4 group overflow-hidden rounded-2xl bg-[#113219] aspect-[3/4] lg:aspect-auto lg:min-h-[460px]">
            <img
              src="/images/impact-field-1.jpg"
              alt="Farmers tending lush sunlit green crop rows at golden hour"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Portrait Image 2 */}
          <div className="lg:col-span-4 group overflow-hidden rounded-2xl bg-[#113219] aspect-[3/4] lg:aspect-auto lg:min-h-[460px]">
            <img
              src="/images/impact-field-2.jpg"
              alt="Dense organic vegetable rows thriving in natural daylight"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Stacked KPI Metrics */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8 lg:pl-6 py-2">
            {brand.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={
                  idx !== brand.metrics.length - 1
                    ? "pb-8 border-b border-white/10"
                    : ""
                }
              >
                <div className="text-5xl sm:text-6xl font-light tracking-tight text-white">
                  {metric.value}
                </div>
                <h3 className="mt-2.5 text-base font-medium text-white">
                  {metric.label}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#9EB3A3] leading-relaxed max-w-xs">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
