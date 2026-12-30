import type { Metadata } from "next";
import TradePlatform from "@/components/TradePlatform";

export const metadata: Metadata = {
  title: "MABA Trade Pilot — B2B Product Catalog & Distributor Ordering",
  description:
    "1-category B2B pilot catalog and bulk ordering flow connecting African manufacturers and farmers directly to distributors.",
};

export default function MabaPilotPage() {
  return <TradePlatform brandKey="maba" />;
}
