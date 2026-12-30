export interface Article {
  slug: string;
  tag: "Sustainability" | "Products" | "Regenerative" | "Innovation";
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  body: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: "sustainable-farming-climate-change",
    tag: "Sustainability",
    title: "Sustainable Farming in the Age of Climate Change",
    excerpt:
      "Explore how farmers worldwide are adapting to rising temperatures and unpredictable weather using eco-friendly and tech-based solutions.",
    readTime: "5 min read",
    date: "December 18, 2026",
    author: "Dr. Amina Bello, Chief Agronomist",
    image: "/images/insight-climate.jpg",
    body: [
      "Across West Africa and global agricultural belts, shifting rainfall windows and rising daytime highs have made traditional calendar-based planting increasingly unreliable. Growers who once relied on seasonal intuition are now pairing generational knowledge with localized climate telemetry.",
      "By combining drought-tolerant cover crops with soil moisture sensors and automated drip scheduling, partner farms have cut irrigation water usage by up to 40% while stabilizing harvest quality even during dry spells.",
      "For wholesale distributors, climate resilience is no longer an abstract sustainability talking point—it directly protects supply continuity, export-grade consistency, and predictable pricing across every quarter.",
    ],
  },
  {
    slug: "smart-technology-modern-agriculture",
    tag: "Products",
    title: "How Smart Technology Is Transforming Modern Agriculture",
    excerpt:
      "Discover how AI, IoT, and automation are helping farmers monitor crops, boost yields, and reduce waste—shaping the future of agriculture.",
    readTime: "6 min read",
    date: "December 11, 2026",
    author: "Tunde Adeyemi, Head of Trade Systems",
    image: "/images/insight-smart-tech.jpg",
    body: [
      "Modern agritech does not end at the farm gate. While solar-powered soil probes and satellite NDVI imagery help producers spot nutrient stress days earlier, the biggest commercial leak often happens after harvest—when buyers struggle to verify stock, grades, and pricing.",
      "Connecting field telemetry directly to a live B2B distributor catalog closes that gap. Buyers see verified harvest lots, exact moisture percentages, minimum order quantities, and real-time fulfillment lead times in one place.",
      "When distributors can move from product discovery to a confirmed proforma invoice in three minutes instead of three days of scattered chat messages, both farmers and buyers capture value that previously leaked out of the chain.",
    ],
  },
  {
    slug: "regenerative-farming-greener-future",
    tag: "Regenerative",
    title: "Building a Greener Future Through Regenerative Farming",
    excerpt:
      "Learn how soil-first cultivation, natural composting, and biodiversity restoration revitalize farmland for generations to come.",
    readTime: "4 min read",
    date: "December 2, 2026",
    author: "Chidinma Okafor, Soil & Quality Lead",
    image: "/images/insight-regenerative.jpg",
    body: [
      "Healthy soil is a living ecosystem. Years of heavy synthetic inputs and deep tillage strip away microbial life and organic carbon, leaving fields vulnerable to erosion and declining yields.",
      "Regenerative cooperatives across our network are reversing that trend through minimum-till cultivation, organic compost enrichment, and intercropping nitrogen-fixing legumes alongside cash crops like cashew, ginger, and cocoa.",
      "Within two harvest cycles, participating farms report stronger root density, higher nutrient retention, and cleaner residue profiles—unlocking premium export-grade buyers who demand traceable, eco-certified sourcing.",
    ],
  },
  {
    slug: "sustainable-farming-modern-era",
    tag: "Innovation",
    title: "Sustainable Farming in the Modern Era",
    excerpt:
      "See how controlled-environment greenhouses and data-driven irrigation combine agricultural heritage with next-generation efficiency.",
    readTime: "5 min read",
    date: "November 24, 2026",
    author: "Kofi Mensah, Operations Director",
    image: "/images/insight-modern-era.jpg",
    body: [
      "Controlled-environment greenhouses and modular solar drying hubs are allowing African agro-processors to produce uniform, market-ready goods year-round rather than selling raw harvests at peak-season discounts.",
      "By standardizing post-harvest drying, cleaning, and packaging into 25kg–64kg wholesale units right at regional aggregation hubs, small and mid-sized producers meet the exact specifications required by supermarket chains and export distributors.",
      "The result is a fairer, faster agricultural economy where producers retain higher margins and distributors receive reliable, audit-ready supply.",
    ],
  },
];

export interface FarmPartner {
  id: string;
  name: string;
  state: string;
  region: "South-West" | "North-Central" | "North-West";
  specialty: string;
  acreage: string;
  certifications: string[];
  capacity: string;
  image: string;
  description: string;
}

export const FARM_PARTNERS: FarmPartner[] = [
  {
    id: "ogbomoso-agro",
    name: "Ogbomoso Agro Co-op",
    state: "Oyo State",
    region: "South-West",
    specialty: "Raw Cashew Nuts (KOR 48+)",
    acreage: "1,450 Hectares",
    certifications: ["Export Grade", "Traceable Lot"],
    capacity: "180 MT / season",
    image: "/images/impact-field-2.jpg",
    description:
      "Collective of 120 smallholder cashew growers utilizing solar drying tables and standardized 50kg jute bagging for domestic and export buyers.",
  },
  {
    id: "kwara-women-shea",
    name: "Kwara Women Producers",
    state: "Kwara State",
    region: "North-Central",
    specialty: "Grade-A Unrefined Shea Butter",
    acreage: "Wild-Harvested Belt",
    certifications: ["Organic Certified", "Fair Trade"],
    capacity: "65 MT / quarter",
    image: "/images/insight-regenerative.jpg",
    description:
      "Women-led processing cooperative producing cold-pressed ivory shea butter in food-safe lined 25kg cartons for cosmetics and food brands.",
  },
  {
    id: "kaduna-highland",
    name: "Kaduna Highland Farms",
    state: "Kaduna State",
    region: "North-West",
    specialty: "Sun-Dried Split Ginger (ASTA)",
    acreage: "820 Hectares",
    certifications: ["Export Grade", "Lab Moisture Tested"],
    capacity: "110 MT / season",
    image: "/images/insight-climate.jpg",
    description:
      "Precision-irrigated highland ginger estates producing high-oleoresin split ginger verified below 10% moisture.",
  },
  {
    id: "idanre-growers",
    name: "Idanre Growers Union",
    state: "Ondo State",
    region: "South-West",
    specialty: "Fermented Main-Crop Cocoa",
    acreage: "2,100 Hectares",
    certifications: ["Export Grade", "Shade-Grown"],
    capacity: "240 MT / season",
    image: "/images/impact-field-1.jpg",
    description:
      "Multi-generational shade-grown cocoa farmers practicing box fermentation and uniform grading for industrial processors.",
  },
  {
    id: "nasarawa-seed-mills",
    name: "Nasarawa Seed Mills",
    state: "Nasarawa State",
    region: "North-Central",
    specialty: "Whitish Hulled Sesame Seeds",
    acreage: "960 Hectares",
    certifications: ["99.5% Purity", "Wholesale Grade"],
    capacity: "140 MT / season",
    image: "/images/insight-smart-tech.jpg",
    description:
      "Automated optical-sorting and hulling facility delivering clean, high-oil sesame directly to regional food distributors.",
  },
  {
    id: "abeokuta-mills",
    name: "Abeokuta Mills Ltd",
    state: "Ogun State",
    region: "South-West",
    specialty: "High-Quality Cassava Flour (HQCF)",
    acreage: "640 Hectares",
    certifications: ["NAFDAC Ready", "Wholesale Grade"],
    capacity: "95 MT / month",
    image: "/images/insight-modern-era.jpg",
    description:
      "Flash-dried industrial cassava flour mill supplying commercial bakeries, supermarkets, and packaged food manufacturers.",
  },
];
