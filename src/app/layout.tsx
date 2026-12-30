import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { TradeProvider } from "@/context/TradeContext";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Verdanta — Sustainable Agriculture & B2B Agro-Trade",
  description:
    "Verdanta empowers African farmers and manufacturers with eco-friendly methods, verified catalogs, and frictionless B2B distributor ordering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="font-sans antialiased overflow-x-hidden">
        <TradeProvider>{children}</TradeProvider>
      </body>
    </html>
  );
}
