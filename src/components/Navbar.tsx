"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, ShoppingBag } from "lucide-react";
import { useTrade } from "@/context/TradeContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Farms", href: "/farms" },
  { label: "Products", href: "/products" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { brand, cart, openDrawer } = useTrade();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "/maba";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A2611]/92 backdrop-blur-md py-3 shadow-lg shadow-black/15"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link
          href={brand.key === "maba" ? "/maba" : "/"}
          className="text-white font-semibold tracking-[0.12em] text-base sm:text-lg uppercase flex items-center gap-2 shrink-0"
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#D4F34A]" />
          {brand.wordmark}
        </Link>

        {/* Center Glassmorphic Pill Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 bg-black/45 backdrop-blur-md border border-white/10 rounded-full p-1.5"
        >
          {navLinks.map((item) => {
            const active = isLinkActive(item.href);
            const targetHref =
              item.href === "/" && brand.key === "maba" ? "/maba" : item.href;
            return (
              <Link
                key={item.label}
                href={targetHref}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  active
                    ? "bg-[#D4F34A] text-[#0A2611]"
                    : "text-white/85 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Order Bag + Contact CTA */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open bulk order drawer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#D4F34A]" />
            <span>Order</span>
            <span className="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full bg-[#D4F34A] text-[#0A2611] text-[11px] font-bold">
              {cart.length}
            </span>
          </button>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-xs font-semibold pl-5 pr-1.5 py-1.5 rounded-full transition-colors duration-200"
          >
            <span>Contact Us</span>
            <span className="w-7 h-7 rounded-full bg-[#0A2611] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open bulk order drawer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-xs font-semibold text-white"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#D4F34A]" />
            <span>{cart.length}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/15 flex items-center justify-center text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-5 rounded-2xl bg-[#0A2611]/95 backdrop-blur-xl border border-white/10 p-5 shadow-2xl">
          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const active = isLinkActive(item.href);
              const targetHref =
                item.href === "/" && brand.key === "maba" ? "/maba" : item.href;
              return (
                <Link
                  key={item.label}
                  href={targetHref}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#D4F34A] text-[#0A2611]"
                      : "text-white/85 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-between bg-[#D4F34A] text-[#0A2611] text-sm font-semibold pl-5 pr-2 py-2 rounded-full"
            >
              <span>Contact Us</span>
              <span className="w-8 h-8 rounded-full bg-[#0A2611] text-white flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
