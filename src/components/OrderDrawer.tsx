"use client";

import { useState, useEffect, FormEvent } from "react";
import {
  X,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  ArrowUpRight,
  Truck,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { BrandConfig } from "@/lib/brands";
import { CartItem, Currency, formatMoney } from "./CatalogSection";

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  brand: BrandConfig;
  currency: Currency;
  cart: CartItem[];
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

interface ConfirmedOrder {
  reference: string;
  company: string;
  contactName: string;
  phone: string;
  delivery: string;
  payment: string;
  itemCount: number;
  totalNgn: number;
  totalUsd: number;
  timestamp: string;
}

export default function OrderDrawer({
  open,
  onClose,
  brand,
  currency,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: OrderDrawerProps) {
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [delivery, setDelivery] = useState("Lagos Warehouse Delivery");
  const [payment, setPayment] = useState("Bank Transfer / Proforma Invoice");
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const totalUnits = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotalNgn = cart.reduce(
    (acc, item) => acc + item.product.priceNgn * item.quantity,
    0
  );
  const subtotalUsd = cart.reduce(
    (acc, item) => acc + item.product.priceUsd * item.quantity,
    0
  );

  // Automatic 3% distributor volume discount at 50+ units
  const qualifiesForDiscount = totalUnits >= 50;
  const discountRate = qualifiesForDiscount ? 0.03 : 0;
  const netNgn = Math.round(subtotalNgn * (1 - discountRate));
  const netUsd = Math.round(subtotalUsd * (1 - discountRate));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const ref = `${brand.orderPrefix}-2026-${randomDigits}`;

    setConfirmed({
      reference: ref,
      company: company.trim(),
      contactName: contactName.trim(),
      phone: phone.trim(),
      delivery,
      payment,
      itemCount: cart.length,
      totalNgn: netNgn,
      totalUsd: netUsd,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
    onClearCart();
  };

  const handleResetAndClose = () => {
    setConfirmed(null);
    setCompany("");
    setContactName("");
    setPhone("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bulk Order & Proforma Request"
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#0A2611] text-white h-full flex flex-col shadow-2xl border-l border-white/10"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4F34A]">
              {brand.wordmark} · Direct B2B Checkout
            </span>
            <h2 className="text-lg font-semibold text-white mt-0.5">
              {confirmed ? "Order Request Confirmed" : "Bulk Order & Proforma"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmed ? (
            <div className="py-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D4F34A] text-[#0A2611] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold text-white">
                Proforma Ready — Zero Back-and-Forth
              </h3>
              <p className="mt-2 text-sm text-[#9EB3A3] leading-relaxed">
                Your structured distributor order has been logged and routed to
                verified fulfillment coordinators. No manual chat negotiation
                required.
              </p>

              <div className="mt-6 rounded-2xl bg-[#113219] border border-white/10 p-5 space-y-3 text-sm">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-[#9EB3A3]">Order Reference</span>
                  <span className="font-mono font-bold text-[#D4F34A]">
                    {confirmed.reference}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9EB3A3]">Distributor</span>
                  <span className="font-medium text-white">
                    {confirmed.company}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9EB3A3]">Contact</span>
                  <span className="text-white">
                    {confirmed.contactName} ({confirmed.phone})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9EB3A3]">Fulfillment</span>
                  <span className="text-white">{confirmed.delivery}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9EB3A3]">Payment</span>
                  <span className="text-white">{confirmed.payment}</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <span className="text-[#9EB3A3]">Confirmed Total</span>
                  <span className="text-lg font-bold text-[#D4F34A]">
                    {formatMoney(
                      confirmed.totalNgn,
                      confirmed.totalUsd,
                      currency
                    )}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 w-full py-3 rounded-full bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-sm font-semibold transition-colors cursor-pointer"
              >
                Back to Pilot Catalog
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D4F34A] mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="text-base font-medium text-white">
                Your bulk order list is empty
              </h3>
              <p className="mt-2 text-xs text-[#9EB3A3] max-w-xs leading-relaxed">
                Select any verified commodity from the pilot catalog to preview
                MOQ pricing and instant proforma generation.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 rounded-full bg-[#D4F34A] text-[#0A2611] text-xs font-semibold cursor-pointer"
              >
                Browse Pilot Catalog
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Line Items */}
              <div className="space-y-3">
                {cart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="rounded-2xl bg-[#113219] border border-white/10 p-4 flex gap-3.5"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-white truncate">
                          {product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-white/45 hover:text-red-300 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#9EB3A3]">
                        {product.supplier} · {product.unit}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 bg-black/30 rounded-lg p-1">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(
                                product.id,
                                Math.max(product.moq, quantity - product.step)
                              )
                            }
                            disabled={quantity <= product.moq}
                            className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-white disabled:opacity-35 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold px-1.5">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(product.id, quantity + product.step)
                            }
                            className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-white cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-[#D4F34A]">
                          {formatMoney(
                            product.priceNgn * quantity,
                            product.priceUsd * quantity,
                            currency
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Volume Discount Callout */}
              <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs flex items-center justify-between">
                <span className="text-[#9EB3A3]">
                  {qualifiesForDiscount
                    ? "3% Bulk Distributor Tier Applied (50+ units)"
                    : `Add ${50 - totalUnits} more units to unlock 3% volume discount`}
                </span>
                <span className="font-semibold text-[#D4F34A]">
                  {totalUnits} units
                </span>
              </div>

              {/* Distributor Checkout Form */}
              <form id="b2b-order-form" onSubmit={handleSubmit} className="space-y-3.5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-white/60">
                  Distributor Details
                </h3>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company / Distributor Name *"
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4F34A]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Buyer Name *"
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4F34A]"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp *"
                    className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4F34A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-[11px] text-[#9EB3A3] mb-1">
                      <Truck className="w-3.5 h-3.5 text-[#D4F34A]" />
                      Fulfillment Option
                    </span>
                    <select
                      value={delivery}
                      onChange={(e) => setDelivery(e.target.value)}
                      className="w-full rounded-xl bg-[#113219] border border-white/15 px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4F34A]"
                    >
                      <option value="Lagos Warehouse Delivery">
                        Lagos Warehouse Delivery
                      </option>
                      <option value="Port / Export Consolidation">
                        Port / Export Consolidation
                      </option>
                      <option value="Producer Farm-Gate Pickup">
                        Producer Farm-Gate Pickup
                      </option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="flex items-center gap-1.5 text-[11px] text-[#9EB3A3] mb-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D4F34A]" />
                      Payment Preference
                    </span>
                    <select
                      value={payment}
                      onChange={(e) => setPayment(e.target.value)}
                      className="w-full rounded-xl bg-[#113219] border border-white/15 px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4F34A]"
                    >
                      <option value="Bank Transfer / Proforma Invoice">
                        Bank Transfer / Proforma
                      </option>
                      <option value="Escrow / Pay on Inspection">
                        Escrow / Pay on Inspection
                      </option>
                      <option value="Net-15 Verified Buyer">
                        Net-15 Verified Buyer
                      </option>
                    </select>
                  </label>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer Totals & Submit */}
        {!confirmed && cart.length > 0 && (
          <div className="px-6 py-5 border-t border-white/10 bg-[#071C0C]">
            <div className="space-y-1.5 text-xs mb-4">
              <div className="flex justify-between text-[#9EB3A3]">
                <span>Subtotal ({totalUnits} units)</span>
                <span>{formatMoney(subtotalNgn, subtotalUsd, currency)}</span>
              </div>
              {qualifiesForDiscount && (
                <div className="flex justify-between text-[#D4F34A]">
                  <span>Volume Discount (3%)</span>
                  <span>
                    -
                    {formatMoney(
                      subtotalNgn - netNgn,
                      subtotalUsd - netUsd,
                      currency
                    )}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-white pt-1.5 border-t border-white/10">
                <span>Estimated Total</span>
                <span className="text-[#D4F34A]">
                  {formatMoney(netNgn, netUsd, currency)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              form="b2b-order-form"
              className="w-full group inline-flex items-center justify-between bg-[#D4F34A] hover:bg-[#C4E832] text-[#0A2611] text-sm font-semibold pl-5 pr-2 py-2 rounded-full transition-colors cursor-pointer"
            >
              <span>Submit Order &amp; Generate Proforma</span>
              <span className="w-8 h-8 rounded-full bg-[#0A2611] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
