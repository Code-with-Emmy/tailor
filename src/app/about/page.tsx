"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Layers, Zap, Globe2 } from "lucide-react";
import { useTrade } from "@/context/TradeContext";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import LogoStrip from "@/components/LogoStrip";
import ImpactSection from "@/components/ImpactSection";
import Footer from "@/components/Footer";

const workflowSteps = [
  {
    step: "01",
    icon: ShieldCheck,
    title: "Producer Verification & Grading",
    description:
      "We verify farm cooperatives and agro-processors on moisture specs, packaging standards, and fulfillment readiness before listing.",
  },
  {
    step: "02",
    icon: Layers,
    title: "Transparent 1-Category Catalog",
    description:
      "Distributors see live stock, origin states, MOQs, and wholesale pricing in NGN or USD upfront—eliminating stalled inquiries.",
  },
  {
    step: "03",
    icon: Zap,
    title: "3-Minute Bulk Order & Proforma",
    description:
      "Buyers build multi-item bulk orders, select delivery or export consolidation, and receive an instant structured proforma reference.",
  },
];

const values = [
  {
    title: "Producer-First Margins",
    body: "Direct digital ordering removes opaque middlemen so farmers and local manufacturers capture fair, predictable wholesale value.",
  },
  {
    title: "Audit-Ready Quality",
    body: "Every lot lists standardized unit weights, grade classifications, and moisture or purity benchmarks required by institutional buyers.",
  },
  {
    title: "Built to Scale by Category",
    body: "We launch with one focused pilot category to prove distributor adoption quickly before expanding across wider product lines.",
  },
];

export default function AboutPage() {
  const { brand } = useTrade();

  return (
    <main className="min-h-screen bg-[#0A2611]">
      <Navbar />
      <PageHeader
        eyebrow="About Us"
        title="Building the Digital Backbone for African Agro-Trade"
        subtitle="We pair regenerative agricultural supply with modern B2B catalog and ordering software so farmers, manufacturers, and distributors trade without friction."
        image="/images/impact-field-1.jpg"
        ctaLabel="Browse Pilot Catalog"
        ctaHref="/products"
      />

      <LogoStrip />

      {/* 3-Step Workflow on Crisp Light Surface */}
      <section className="bg-[#F6F7F5] text-[#0C140E] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-normal uppercase tracking-tight leading-[1.12] max-w-xl">
              How We Eliminate Back-and-Forth Ordering
            </h2>
            <p className="text-sm text-[#5A665D] max-w-sm leading-relaxed">
              Great agricultural networks lose revenue when buyers cannot inspect
              products and place orders cleanly. Here is how our pilot fixes it.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {workflowSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl border border-[#0C140E]/10 p-7 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="w-11 h-11 rounded-xl bg-[#0A2611] text-[#D4F34A] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-mono font-bold text-[#5A665D]">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-[#0C140E]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#5A665D] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ImpactSection brand={brand} />

      {/* Core Principles */}
      <section className="bg-[#F6F7F5] text-[#0C140E] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-[#0A2611] text-white p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D4F34A]">
                <Globe2 className="w-4 h-4" />
                Our Operating Principles
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-normal uppercase tracking-tight leading-[1.12]">
                Rooted in Trust. Engineered for Speed.
              </h2>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-xs sm:text-sm font-semibold pl-5 pr-1.5 py-1.5 rounded-full transition-colors"
                >
                  <span>Book a Pilot Discovery Call</span>
                  <span className="w-7 h-7 rounded-full bg-[#0A2611] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="rounded-2xl bg-[#113219] border border-white/10 p-6"
                >
                  <h3 className="text-base font-semibold text-[#D4F34A]">
                    {v.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#9EB3A3] leading-relaxed">
                    {v.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
