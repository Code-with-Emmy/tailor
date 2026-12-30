"use client";

import { useEffect } from "react";
import { BrandKey, BRANDS } from "@/lib/brands";
import { useTrade } from "@/context/TradeContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import CatalogSection from "@/components/CatalogSection";
import ImpactSection from "@/components/ImpactSection";
import VideoShowcase from "@/components/VideoShowcase";
import InsightsGrid from "@/components/InsightsGrid";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

interface TradePlatformProps {
  brandKey: BrandKey;
}

export default function TradePlatform({ brandKey }: TradePlatformProps) {
  const {
    setBrandKey,
    currency,
    setCurrency,
    cart,
    addToCart,
    openDrawer,
  } = useTrade();

  useEffect(() => {
    setBrandKey(brandKey);
  }, [brandKey, setBrandKey]);

  const brand = BRANDS[brandKey];

  return (
    <main className="min-h-screen bg-[#0A2611]">
      <Navbar />
      <Hero brand={brand} />
      <LogoStrip />
      <CatalogSection
        brand={brand}
        currency={currency}
        onCurrencyChange={setCurrency}
        cart={cart}
        onAddToCart={addToCart}
        onOpenDrawer={openDrawer}
      />
      <ImpactSection brand={brand} />
      <VideoShowcase />
      <InsightsGrid />
      <FaqSection brand={brand} />
      <Footer />
    </main>
  );
}
