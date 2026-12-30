"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, ShieldCheck, ArrowUpRight, Sprout } from "lucide-react";
import { FARM_PARTNERS } from "@/lib/content";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import VideoShowcase from "@/components/VideoShowcase";
import Footer from "@/components/Footer";

const REGIONS = ["All Regions", "South-West", "North-Central", "North-West"] as const;

export default function FarmsPage() {
  const [region, setRegion] = useState<string>("All Regions");

  const filtered =
    region === "All Regions"
      ? FARM_PARTNERS
      : FARM_PARTNERS.filter((f) => f.region === region);

  return (
    <main className="min-h-screen bg-[#0A2611]">
      <Navbar />
      <PageHeader
        eyebrow="Verified Producer Network"
        title="Our Farms & Regional Processing Hubs"
        subtitle="Meet the vetted cooperatives, estates, and agro-processors powering our verified B2B catalog across Nigeria’s key agricultural belts."
        image="/images/impact-field-2.jpg"
        ctaLabel="Order From These Farms"
        ctaHref="/products"
      />

      {/* Producer Directory */}
      <section className="bg-[#0A2611] text-white py-16 sm:py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-normal uppercase tracking-tight">
                Active Pilot Supply Partners
              </h2>
              <p className="mt-1 text-sm text-[#9EB3A3]">
                Filter by agricultural corridor to inspect capacity and certifications.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {REGIONS.map((r) => {
                const active = region === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#D4F34A] text-[#0A2611]"
                        : "bg-white/5 border border-white/15 text-white/80 hover:border-[#D4F34A]/60"
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((farm) => (
              <article
                key={farm.id}
                className="group rounded-2xl bg-[#113219] border border-white/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={farm.image}
                      alt={farm.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A2611]/85 backdrop-blur-md text-[11px] font-semibold text-[#D4F34A]">
                      <MapPin className="w-3 h-3" />
                      {farm.state}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs text-[#9EB3A3]">
                      <Sprout className="w-3.5 h-3.5 text-[#D4F34A]" />
                      <span>{farm.specialty}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {farm.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#9EB3A3] leading-relaxed">
                      {farm.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {farm.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/85"
                        >
                          <ShieldCheck className="w-3 h-3 text-[#D4F34A]" />
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-black/20 border-t border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[#9EB3A3] block text-[11px]">
                      Supply Capacity
                    </span>
                    <span className="font-semibold text-white">
                      {farm.capacity} · {farm.acreage}
                    </span>
                  </div>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1 font-semibold text-[#D4F34A] hover:underline"
                  >
                    <span>Order</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VideoShowcase />
      <Footer />
    </main>
  );
}
