"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";
import { BRANDS, BrandConfig, BrandKey } from "@/lib/brands";
import { CatalogProduct } from "@/lib/catalog";
import { CartItem, Currency } from "@/components/CatalogSection";
import OrderDrawer from "@/components/OrderDrawer";

interface TradeContextValue {
  brandKey: BrandKey;
  brand: BrandConfig;
  setBrandKey: (key: BrandKey) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  cart: CartItem[];
  addToCart: (product: CatalogProduct, quantity: number) => void;
  updateQty: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const TradeContext = createContext<TradeContextValue | null>(null);

export function TradeProvider({ children }: { children: ReactNode }) {
  const [brandKey, setBrandKey] = useState<BrandKey>("verdanta");
  const [currency, setCurrency] = useState<Currency>("NGN");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const addToCart = useCallback((product: CatalogProduct, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity } : item
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const updateQty = useCallback((productId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);
  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const brand = BRANDS[brandKey];

  return (
    <TradeContext.Provider
      value={{
        brandKey,
        brand,
        setBrandKey,
        currency,
        setCurrency,
        cart,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
        drawerOpen,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
      <OrderDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        brand={brand}
        currency={currency}
        cart={cart}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />
    </TradeContext.Provider>
  );
}

export function useTrade() {
  const ctx = useContext(TradeContext);
  if (!ctx) {
    throw new Error("useTrade must be used within a TradeProvider");
  }
  return ctx;
}
