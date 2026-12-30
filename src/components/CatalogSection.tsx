"use client";

import { useState, useMemo } from "react";
import {
  Search,
  MapPin,
  ShieldCheck,
  Clock,
  Plus,
  Minus,
  ShoppingBag,
  Check,
} from "lucide-react";
import { PILOT_PRODUCTS, CatalogProduct } from "@/lib/catalog";
import { BrandConfig } from "@/lib/brands";

export type Currency = "NGN" | "USD";

export interface CartItem {
  product: CatalogProduct;
  quantity: number;
}

interface CatalogSectionProps {
  brand: BrandConfig;
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  cart: CartItem[];
  onAddToCart: (product: CatalogProduct, quantity: number) => void;
  onOpenDrawer: () => void;
}

const GRADES = [
  "All",
  "Export Grade",
  "Wholesale Grade",
  "Organic Certified",
] as const;

export function formatMoney(amountNgn: number, amountUsd: number, currency: Currency) {
  if (currency === "USD") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amountUsd);
  }
  return `₦${new Intl.NumberFormat("en-NG", {
    maximumFractionDigits: 0,
  }).format(amountNgn)}`;
}

export default function CatalogSection({
  brand,
  currency,
  onCurrencyChange,
  cart,
  onAddToCart,
  onOpenDrawer,
}: CatalogSectionProps) {
  const [selectedGrade, setSelectedGrade] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(PILOT_PRODUCTS.map((p) => [p.id, p.moq]))
  );
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return PILOT_PRODUCTS.filter((p) => {
      const matchesGrade = selectedGrade === "All" || p.grade === selectedGrade;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.supplier.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      return matchesGrade && matchesQuery;
    });
  }, [selectedGrade, query]);

  const adjustQty = (product: CatalogProduct, delta: number) => {
    setQuantities((prev) => {
      const current = prev[product.id] ?? product.moq;
      const next = Math.max(product.moq, current + delta);
      return { ...prev, [product.id]: next };
    });
  };

  const handleAdd = (product: CatalogProduct) => {
    const qty = quantities[product.id] ?? product.moq;
    onAddToCart(product, qty);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  const cartCount = cart.length;

  return (
    <section
      id="catalog"
      className="bg-[#F6F7F5] text-[#0C140E] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Eyebrow + Currency Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A2611] text-[#D4F34A] text-xs font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#D4F34A] animate-pulse" />
            {brand.pilotLabel}
          </span>

          <div className="flex items-center gap-3">
            {/* NGN / USD Currency Switcher */}
            <div
              role="group"
              aria-label="Select currency"
              className="inline-flex items-center bg-white border border-[#0C140E]/12 rounded-full p-1 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => onCurrencyChange("NGN")}
                className={`px-3.5 py-1 rounded-full transition-colors cursor-pointer ${
                  currency === "NGN"
                    ? "bg-[#0A2611] text-white"
                    : "text-[#5A665D] hover:text-[#0C140E]"
                }`}
              >
                NGN (₦)
              </button>
              <button
                type="button"
                onClick={() => onCurrencyChange("USD")}
                className={`px-3.5 py-1 rounded-full transition-colors cursor-pointer ${
                  currency === "USD"
                    ? "bg-[#0A2611] text-white"
                    : "text-[#5A665D] hover:text-[#0C140E]"
                }`}
              >
                USD ($)
              </button>
            </div>

            {cartCount > 0 && (
              <button
                type="button"
                onClick={onOpenDrawer}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-xs font-semibold transition-colors cursor-pointer shadow-sm"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Review Order ({cartCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-normal uppercase tracking-tight leading-[1.12] max-w-2xl">
            {brand.catalogHeadline}
          </h2>
          <p className="text-sm text-[#5A665D] max-w-sm leading-relaxed">
            {brand.catalogSubtitle}
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#0C140E]/10">
          <div className="flex flex-wrap items-center gap-2">
            {GRADES.map((grade) => {
              const active = selectedGrade === grade;
              return (
                <button
                  key={grade}
                  type="button"
                  onClick={() => setSelectedGrade(grade)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0A2611] text-[#D4F34A]"
                      : "bg-white border border-[#0C140E]/12 text-[#0C140E]/75 hover:border-[#0A2611]"
                  }`}
                >
                  {grade}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#5A665D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search product, supplier, state..."
              className="w-full bg-white border border-[#0C140E]/12 rounded-full pl-10 pr-4 py-2 text-xs sm:text-sm text-[#0C140E] placeholder:text-[#5A665D]/70 focus:outline-none focus:border-[#0A2611]"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const qty = quantities[product.id] ?? product.moq;
            const inCartItem = cart.find((c) => c.product.id === product.id);
            const isJustAdded = justAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-[#0C140E]/10 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
              >
                <div>
                  {/* Product Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A2611]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-[#0A2611]/85 backdrop-blur-md text-[#D4F34A] text-[11px] font-semibold">
                        {product.grade}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0A2611] text-[11px] font-semibold">
                        MOQ: {product.moq}
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5A665D]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0A2611]" />
                      <span>{product.supplier}</span>
                      <span className="text-[#0C140E]/25">•</span>
                      <MapPin className="w-3 h-3" />
                      <span>{product.origin}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-semibold text-[#0C140E] leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#5A665D] leading-relaxed">
                      {product.summary}
                    </p>

                    {/* Price & Lead Time */}
                    <div className="mt-4 pt-4 border-t border-[#0C140E]/8 flex items-end justify-between gap-2">
                      <div>
                        <div className="text-xl font-bold text-[#0A2611] tracking-tight">
                          {formatMoney(product.priceNgn, product.priceUsd, currency)}
                        </div>
                        <div className="text-[11px] text-[#5A665D]">
                          per {product.unit}
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-1 text-[11px] text-[#5A665D] bg-[#F6F7F5] px-2.5 py-1 rounded-full">
                        <Clock className="w-3 h-3" />
                        <span>{product.leadTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* MOQ Quantity Stepper & Add Button */}
                <div className="px-5 pb-5 pt-1">
                  <div className="flex items-center justify-between gap-3 bg-[#F6F7F5] rounded-xl p-2 mb-3">
                    <span className="text-[11px] font-medium text-[#5A665D] pl-1">
                      Order Qty
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustQty(product, -product.step)}
                        disabled={qty <= product.moq}
                        aria-label={`Decrease quantity for ${product.name}`}
                        className="w-7 h-7 rounded-lg bg-white border border-[#0C140E]/12 flex items-center justify-center text-[#0C140E] disabled:opacity-40 hover:border-[#0A2611] cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="min-w-[2.5rem] text-center text-sm font-semibold text-[#0C140E]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustQty(product, product.step)}
                        aria-label={`Increase quantity for ${product.name}`}
                        className="w-7 h-7 rounded-lg bg-white border border-[#0C140E]/12 flex items-center justify-center text-[#0C140E] hover:border-[#0A2611] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                      isJustAdded
                        ? "bg-[#0A2611] text-[#D4F34A]"
                        : "bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611]"
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added to Bulk Order
                        </>
                      ) : inCartItem ? (
                        `Update Order (${inCartItem.quantity} in cart)`
                      ) : (
                        "Add to Bulk Order"
                      )}
                    </span>
                    <span className="font-bold">
                      {formatMoney(
                        product.priceNgn * qty,
                        product.priceUsd * qty,
                        currency
                      )}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-10 text-center py-14 rounded-2xl bg-white border border-[#0C140E]/10">
            <p className="text-sm font-medium text-[#0C140E]">
              No products matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedGrade("All");
              }}
              className="mt-3 text-xs font-semibold text-[#0A2611] underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
