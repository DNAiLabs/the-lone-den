/**
 * Payment hook. Structured for Stripe Checkout:
 *  - When VITE_STRIPE_PUBLISHABLE_KEY is set, the cart is POSTed to a serverless function
 *    (/.netlify/functions/create-checkout-session) that creates a Stripe Checkout Session with the
 *    SECRET key and returns { url }; the browser is redirected to Stripe's hosted payment page.
 *  - When it's missing, the store runs in demo mode: no payment is taken and a fake order is created.
 */
import type { CartItem } from "./cart";

export const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string | undefined;
export const isDemoStore = !stripeKey;

export type CheckoutPayload = {
  items: CartItem[];
  contact: { email: string; phone?: string };
  shipping: { name: string; address1: string; address2?: string; city: string; state: string; zip: string; country: string };
  method: "standard" | "express";
  totals: { subtotal: number; shipping: number; tax: number; total: number };
};

export type DemoOrder = CheckoutPayload & { orderNumber: string; placedAt: string; demo: true };
const LAST_ORDER = "den_last_order";

export async function startCheckout(payload: CheckoutPayload): Promise<{ redirect?: string; order?: DemoOrder }> {
  if (!isDemoStore) {
    const res = await fetch("/.netlify/functions/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Payments aren't set up yet. Please try again later.");
    const { url } = await res.json();
    return { redirect: url };
  }
  await new Promise((r) => setTimeout(r, 700)); // feel real
  const order: DemoOrder = {
    ...payload,
    orderNumber: `LD-${Date.now().toString(36).toUpperCase().slice(-6)}`,
    placedAt: new Date().toISOString(),
    demo: true,
  };
  try { localStorage.setItem(LAST_ORDER, JSON.stringify(order)); } catch { /* ignore */ }
  return { order };
}

export function lastOrder(): DemoOrder | null {
  try { return JSON.parse(localStorage.getItem(LAST_ORDER) || "null"); } catch { return null; }
}
