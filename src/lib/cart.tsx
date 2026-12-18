import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = {
  key: string;              // unique per item+size
  kind: "product" | "listing";
  ref: string;              // product slug or listing id
  name: string;
  brand: string;
  image: string;
  priceCents: number;
  size: string | null;
  color?: string | null;    // chosen color name (house brands)
  qty: number;
  maxQty?: number;          // 1 for Hand-Cut 1-of-1s and seller listings
  href: string;
};

type CartState = {
  items: CartItem[];
  count: number;
  subtotalCents: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<CartItem, "key" | "qty"> & { qty?: number }) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const KEY = "den_cart_v1";
const CartContext = createContext<CartState | null>(null);

export const money = (cents: number) =>
  `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* ignore */ }
  }, [items]);

  // keep tabs in sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) try { setItems(JSON.parse(e.newValue || "[]")); } catch { /* ignore */ }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo<CartState>(() => ({
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    subtotalCents: items.reduce((n, i) => n + i.qty * i.priceCents, 0),
    open,
    setOpen,
    add: (item) => {
      const key = `${item.kind}:${item.ref}:${item.size ?? "-"}:${item.color ?? "-"}`;
      setItems((xs) => {
        const hit = xs.find((x) => x.key === key);
        const max = item.maxQty ?? 10;
        if (hit) return xs.map((x) => (x.key === key ? { ...x, qty: Math.min(max, x.qty + (item.qty ?? 1)) } : x));
        return [...xs, { ...item, key, qty: Math.min(max, item.qty ?? 1) }];
      });
      setOpen(true);
    },
    setQty: (key, qty) =>
      setItems((xs) => xs.flatMap((x) => (x.key !== key ? [x] : qty <= 0 ? [] : [{ ...x, qty: Math.min(x.maxQty ?? 10, qty) }]))),
    remove: (key) => setItems((xs) => xs.filter((x) => x.key !== key)),
    clear: () => setItems([]),
  }), [items, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

// ── Order math ─────────────────────────────────────────────
export const FREE_SHIPPING_OVER = 10000;   // $100
export const STANDARD_SHIPPING = 695;      // $6.95
export const EXPRESS_SHIPPING = 1995;      // $19.95
export const TAX_RATE_ESTIMATE = 0.095;    // LA County estimate; final tax calculated at payment

export function orderTotals(subtotal: number, method: "standard" | "express") {
  const shipping = method === "express" ? EXPRESS_SHIPPING : subtotal >= FREE_SHIPPING_OVER || subtotal === 0 ? 0 : STANDARD_SHIPPING;
  const tax = Math.round(subtotal * TAX_RATE_ESTIMATE);
  return { subtotal, shipping, tax, total: subtotal + shipping + tax };
}
