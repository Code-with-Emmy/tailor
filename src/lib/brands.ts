export type BrandKey = "verdanta" | "maba";

export interface BrandConfig {
  key: BrandKey;
  wordmark: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  aboutHeadline: string;
  aboutSubtitle: string;
  metrics: {
    value: string;
    label: string;
    description: string;
  }[];
  catalogHeadline: string;
  catalogSubtitle: string;
  pilotLabel: string;
  faqSubtitle: string;
  email: string;
  copyright: string;
  orderPrefix: string;
}

export const BRANDS: Record<BrandKey, BrandConfig> = {
  verdanta: {
    key: "verdanta",
    wordmark: "VERDANTA",
    badge: "Sustaining Earth · B2B Trade Hub",
    heroTitle: "Direct African Agro-Trade Without the Back-and-Forth",
    heroSubtitle:
      "We connect verified farmers and agro-processors directly to wholesale distributors with transparent catalogs, clear MOQs, and instant bulk ordering.",
    primaryCta: "Browse Pilot Catalog",
    aboutHeadline: "INNOVATING HOW DISTRIBUTORS SOURCE & ORDER",
    aboutSubtitle:
      "Verdanta combines verified agricultural supply with modern B2B ordering so buyers place bulk orders in minutes, not weeks.",
    metrics: [
      {
        value: "3 min",
        label: "Average Order Time",
        description:
          "Distributors browse live stock, MOQs, and wholesale pricing without endless WhatsApp ping-pong.",
      },
      {
        value: "100%",
        label: "Verified Producers",
        description:
          "Every farm and manufacturer is vetted for grade consistency, packaging, and fulfillment readiness.",
      },
      {
        value: "500+",
        label: "Active Buyers & Farms",
        description:
          "Growing network of African producers and regional distributors scaling sustainable trade.",
      },
    ],
    catalogHeadline: "PILOT CATEGORY: AGRO-COMMODITIES & PROCESSED GOODS",
    catalogSubtitle:
      "Start with one focused category. Inspect export grades, minimum order quantities, and submit a clean bulk order or proforma request in one flow.",
    pilotLabel: "Category Pilot · Live Inventory",
    faqSubtitle:
      "Quick answers for distributors and producers on MOQs, quality verification, wholesale pricing, and how our ordering flow works.",
    email: "trade@verdanta.ag",
    copyright: "Verdanta Agriculture & Trade Inc.",
    orderPrefix: "VRD",
  },
  maba: {
    key: "maba",
    wordmark: "MABA TRADE",
    badge: "MABA Member Network · 1-Category Pilot",
    heroTitle: "Connecting African Manufacturers & Farmers to Distributors",
    heroSubtitle:
      "A clear, verified B2B product catalog and bulk ordering flow built for MABA members—eliminating stalled inquiries and long back-and-forth.",
    primaryCta: "Explore Pilot Catalog",
    aboutHeadline: "BUILT TO TURN MABA INQUIRIES INTO CONFIRMED ORDERS",
    aboutSubtitle:
      "When distributors can see verified products, MOQs, and wholesale tiers upfront, MABA members close orders faster with less friction.",
    metrics: [
      {
        value: "3 min",
        label: "Inquiry to Proforma",
        description:
          "Replace days of scattered chat messages with one structured distributor order flow.",
      },
      {
        value: "100%",
        label: "Verified MABA Members",
        description:
          "Every listing displays origin state, quality grade, and fulfillment lead time upfront.",
      },
      {
        value: "1 Pilot",
        label: "Focused Category Launch",
        description:
          "Prove distributor adoption on one high-demand product category before scaling network-wide.",
      },
    ],
    catalogHeadline: "MABA PILOT CATALOG: AGRO-COMMODITIES & PROCESSED FOODS",
    catalogSubtitle:
      "Interactive prototype of a single-category MABA distributor catalog. Filter by grade, adjust quantities by MOQ, and generate an instant bulk order.",
    pilotLabel: "MABA Pilot · Agro-Commodities",
    faqSubtitle:
      "Common questions from MABA producers and wholesale distributors about onboarding, MOQs, fulfillment, and scaling beyond the pilot.",
    email: "trade@mabanetwork.org",
    copyright: "MABA Trade Pilot · Prototype by Code With Emmy",
    orderPrefix: "MABA",
  },
};
