"use client";

import Link from "next/link";
import { ArrowUpRight, PackageCheck, Percent, Ship } from "lucide-react";
import { useTrade } from "@/context/TradeContext";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import CatalogSection from "@/components/CatalogSection";
import Footer from "@/components/Footer";

const tiers = [
  {
    icon: PackageCheck,
    name: "Starter Wholesale",
    range: "MOQ – 49 Units",
    perk: "Standard Verified Pricing",
    description:
      "Ideal for regional supermarkets, specialty food processors, and first-time trial orders with direct warehouse dispatch.",
  },
  {
    icon: Percent,
    name: "Regional Distributor",
    range: "50 – 149 Units",
    perk: "Automatic 3% Volume Discount",
    description:
      "Applied automatically inside the Bulk Order Drawer. Includes priority lot reservation and consolidated multi-supplier loading.",
  },
  {
    icon: Ship,
    name: "Export & Container Load",
    range: "150+ Units / 20ft FCL",
    perk: "Custom FOB / CIF Quotes",
    description:
      "Dedicated export documentation, phytosanitary coordination, and port consolidation out of Apapa or Tin Can Island.",
  },
];

export default function ProductsPage() {
  const { brand, currency, setCurrency, cart, addToCart, openDrawer } =
    useTrade();

  return (
    <main className="min-h-screen bg-[#0A2611]">
      <Navbar />
      <PageHeader
        eyebrow="Wholesale B2B Catalog"
        title="Verified Products Ready for Bulk Ordering"
        subtitle="Inspect export grades, minimum order quantities, and live NGN/USD pricing. Add items to your bulk order to generate an instant proforma."
        image="/images/insight-smart-tech.jpg"
      />

      <CatalogSection
        brand={brand}
        currency={currency}
        onCurrencyChange={setCurrency}
        cart={cart}
        onAddToCart={addToCart}
        onOpenDrawer={openDrawer}
      />

      {/* Wholesale Volume Tiers */}
      <section className="bg-[#0A2611] text-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl font-normal uppercase tracking-tight leading-[1.12] max-w-xl">
              Transparent Wholesale Volume Tiers
            </h2>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-xs font-semibold pl-5 pr-1.5 py-1.5 rounded-full transition-colors self-start lg:self-auto"
            >
              <span>Request Custom Container Quote</span>
              <span className="w-7 h-7 rounded-full bg-[#0A2611] text-white flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((tier) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.name}
                  className="rounded-2xl bg-[#113219] border border-white/10 p-7"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#D4F34A]/15 text-[#D4F34A] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#D4F34A]">
                    {tier.range}
                  </div>
                  <h3 className="mt-1.5 text-xl font-semibold text-white">
                    {tier.name}
                  </h3>
                  <div className="mt-2 inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/90">
                    {tier.perk}
                  </div>
                  <p className="mt-4 text-sm text-[#9EB3A3] leading-relaxed">
                    {tier.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
