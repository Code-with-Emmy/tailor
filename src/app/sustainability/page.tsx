import Link from "next/link";
import {
  Droplets,
  Leaf,
  Sun,
  HandCoins,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";

const pillars = [
  {
    icon: Droplets,
    stat: "40%",
    title: "Smart Water Conservation",
    description:
      "Soil-moisture probes and targeted drip irrigation eliminate flood-watering waste across partner estates.",
  },
  {
    icon: Leaf,
    stat: "100%",
    title: "Soil-First Regenerative Plots",
    description:
      "Cover cropping, composting, and reduced tillage restore organic matter and protect long-term harvest resilience.",
  },
  {
    icon: Sun,
    stat: "Zero",
    title: "Grid-Dependent Drying",
    description:
      "Modular solar drying tables and low-power telemetry cut post-harvest spoilage and diesel emissions.",
  },
  {
    icon: HandCoins,
    stat: "+22%",
    title: "Stronger Producer Margins",
    description:
      "Direct B2B catalog orders reduce intermediary leakage so cooperatives reinvest directly into sustainable inputs.",
  },
];

const traceabilitySteps = [
  {
    stage: "01 · Harvest & Lot Tagging",
    detail:
      "Each batch is tagged at the cooperative level with origin state, harvest window, and producer verification ID.",
  },
  {
    stage: "02 · Moisture & Grade QA",
    detail:
      "Samples are checked for moisture percentage, purity, and standardized bag/carton weight before appearing in the catalog.",
  },
  {
    stage: "03 · Eco-Packaging & Dispatch",
    detail:
      "Goods ship in breathable jute sacks or food-safe lined cartons via consolidated routes to minimize empty freight miles.",
  },
  {
    stage: "04 · Verified Distributor Receipt",
    detail:
      "Buyers receive a matching digital proforma reference and batch spec sheet upon warehouse or port delivery.",
  },
];

export default function SustainabilityPage() {
  return (
    <main className="min-h-screen bg-[#0A2611]">
      <Navbar />
      <PageHeader
        eyebrow="Sustaining Earth"
        title="Climate-Smart Farming With Full Trade Traceability"
        subtitle="Sustainability is built into every lot we list—from solar-assisted drying and precision irrigation to fair, transparent margins for African growers."
        image="/images/insight-regenerative.jpg"
        ctaLabel="Explore Verified Farms"
        ctaHref="/farms"
      />

      {/* 4 Environmental Pillars */}
      <section className="bg-[#F6F7F5] text-[#0C140E] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-normal uppercase tracking-tight leading-[1.12] max-w-xl">
              Four Measurable Pillars of Responsible Supply
            </h2>
            <p className="text-sm text-[#5A665D] max-w-sm leading-relaxed">
              We track environmental and economic outcomes alongside every bulk
              shipment so distributors can source with confidence.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl border border-[#0C140E]/10 p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-[#0A2611] text-[#D4F34A] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-3xl font-light text-[#0A2611]">
                      {pillar.stat}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-[#0C140E]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#5A665D] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Traceability Timeline */}
      <section className="bg-[#0A2611] text-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4F34A]">
              Farm-to-Distributor Accountability
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-normal uppercase tracking-tight leading-[1.12]">
              Every Bag Traceable Back to Origin
            </h2>
            <p className="mt-4 text-sm text-[#9EB3A3] leading-relaxed">
              Modern retail and export buyers require clear proof of origin and
              handling. Our structured catalog standardizes lot metadata at every
              handoff.
            </p>
            <div className="mt-8">
              <Link
                href="/products"
                className="group inline-flex items-center gap-3 bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-xs sm:text-sm font-semibold pl-5 pr-1.5 py-1.5 rounded-full transition-colors"
              >
                <span>Source Traceable Lots</span>
                <span className="w-7 h-7 rounded-full bg-[#0A2611] text-white flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {traceabilitySteps.map((step) => (
              <div
                key={step.stage}
                className="rounded-2xl bg-[#113219] border border-white/10 p-6 flex items-start gap-4"
              >
                <CheckCircle2 className="w-5 h-5 text-[#D4F34A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {step.stage}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#9EB3A3] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
