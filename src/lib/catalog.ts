export interface CatalogProduct {
  id: string;
  name: string;
  supplier: string;
  origin: string;
  grade: "Export Grade" | "Wholesale Grade" | "Organic Certified";
  unit: string;
  moq: number;
  step: number;
  priceNgn: number;
  priceUsd: number;
  leadTime: string;
  inStock: boolean;
  image: string;
  summary: string;
}

export const PILOT_PRODUCTS: CatalogProduct[] = [
  {
    id: "raw-cashew-w320",
    name: "Raw Cashew Nuts (KOR 48+)",
    supplier: "Ogbomoso Agro Co-op",
    origin: "Oyo State, Nigeria",
    grade: "Export Grade",
    unit: "50kg Jute Bag",
    moq: 20,
    step: 10,
    priceNgn: 115000,
    priceUsd: 74,
    leadTime: "3–5 business days",
    inStock: true,
    image: "/images/impact-field-2.jpg",
    summary: "Sun-dried, moisture < 9%, cleaned and bagged for domestic processors or export.",
  },
  {
    id: "unrefined-shea-butter",
    name: "Grade-A Unrefined Shea Butter",
    supplier: "Kwara Women Producers",
    origin: "Kwara State, Nigeria",
    grade: "Organic Certified",
    unit: "25kg Carton",
    moq: 10,
    step: 5,
    priceNgn: 78000,
    priceUsd: 50,
    leadTime: "2–4 business days",
    inStock: true,
    image: "/images/insight-regenerative.jpg",
    summary: "Cold-processed ivory shea butter in food-safe lined cartons for cosmetics & food.",
  },
  {
    id: "dried-split-ginger",
    name: "Sun-Dried Split Ginger (ASTA)",
    supplier: "Kaduna Highland Farms",
    origin: "Kaduna State, Nigeria",
    grade: "Export Grade",
    unit: "40kg PP Bag",
    moq: 15,
    step: 5,
    priceNgn: 92000,
    priceUsd: 59,
    leadTime: "4–6 business days",
    inStock: true,
    image: "/images/insight-climate.jpg",
    summary: "High-oleoresin Nigerian split ginger, low fiber, lab-tested moisture under 10%.",
  },
  {
    id: "fermented-cocoa-beans",
    name: "Fermented Main-Crop Cocoa",
    supplier: "Idanre Growers Union",
    origin: "Ondo State, Nigeria",
    grade: "Export Grade",
    unit: "64kg Jute Bag",
    moq: 25,
    step: 5,
    priceNgn: 485000,
    priceUsd: 312,
    leadTime: "5–7 business days",
    inStock: true,
    image: "/images/impact-field-1.jpg",
    summary: "Well-fermented Grade 1 beans, uniform bean count, ready for local grinding or port.",
  },
  {
    id: "hulled-sesame-seeds",
    name: "Whitish Hulled Sesame Seeds",
    supplier: "Nasarawa Seed Mills",
    origin: "Nasarawa State, Nigeria",
    grade: "Wholesale Grade",
    unit: "50kg Bag",
    moq: 20,
    step: 10,
    priceNgn: 132000,
    priceUsd: 85,
    leadTime: "3–5 business days",
    inStock: true,
    image: "/images/insight-smart-tech.jpg",
    summary: "99.5% machine-cleaned purity, high oil content (50%+), ideal for food distributors.",
  },
  {
    id: "premium-cassava-flour",
    name: "High-Quality Cassava Flour (HQCF)",
    supplier: "Abeokuta Mills Ltd",
    origin: "Ogun State, Nigeria",
    grade: "Wholesale Grade",
    unit: "25kg Sack",
    moq: 40,
    step: 20,
    priceNgn: 31500,
    priceUsd: 20,
    leadTime: "2–3 business days",
    inStock: true,
    image: "/images/insight-modern-era.jpg",
    summary: "Odorless, fine-milled, NAFDAC-ready industrial flour for bakeries and supermarkets.",
  },
];
