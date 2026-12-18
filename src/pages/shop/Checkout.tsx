import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import GhostHeader from "@/components/GhostHeader";
import { DemoStoreNote } from "@/components/CartLines";
import { inputCls } from "@/components/den-ui";
import { FREE_SHIPPING_OVER, STANDARD_SHIPPING, EXPRESS_SHIPPING, money, orderTotals, useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { isDemoStore, startCheckout } from "@/lib/payments";
import { useMeta } from "@/lib/useMeta";

const lbl = "block font-display text-[10px] tracking-[0.4em] text-gold mb-2";

export default function Checkout() {
  useMeta("Checkout | THE LONE DEN");
  const { items, subtotalCents, clear } = useCart();
  const { user } = useAuth();
  const nav = useNavigate();
  const [method, setMethod] = useState<"standard" | "express">("standard");
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({
    email: user?.email ?? "", phone: "", name: "", address1: "", address2: "", city: "", state: "CA", zip: "", country: "United States",
  });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  const totals = orderTotals(subtotalCents, method);

  if (!items.length && !busy) return <Navigate to="/cart" replace />;

  const placeOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return toast.error("Enter a valid email.");
    if (!/^\d{5}(-\d{4})?$/.test(f.zip.trim()) && f.country === "United States") return toast.error("Enter a valid ZIP code.");
    setBusy(true);
    try {
      const res = await startCheckout({
        items,
        contact: { email: f.email, phone: f.phone || undefined },
        shipping: { name: f.name, address1: f.address1, address2: f.address2 || undefined, city: f.city, state: f.state, zip: f.zip, country: f.country },
        method,
        totals,
      });
      if (res.redirect) { window.location.href = res.redirect; return; }
      clear();
      nav(`/order/confirmed`, { replace: true });
    } catch (err) {
      toast.error((err as Error).message);
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <GhostHeader />
      <section className="mx-auto max-w-[1200px] px-5 lg:px-10 pt-28 md:pt-32 pb-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h1 className="font-display text-4xl md:text-6xl tracking-[0.03em]">CHECKOUT</h1>
          <Link to="/cart" className="text-xs text-muted-foreground hover:text-gold min-h-[44px] inline-flex items-center">← Back to cart</Link>
        </div>
        {isDemoStore && (
          <div className="mb-8 border border-gold/40 bg-gold/5 px-4 py-3 text-xs text-gold">Demo store — no payment taken. Click through freely; nothing is charged or shipped.</div>
        )}
        <form onSubmit={placeOrder} className="grid lg:grid-cols-[1fr_380px] gap-10">
          <div className="space-y-10">
            <fieldset className="space-y-4">
              <legend className="font-display tracking-[0.3em] text-sm mb-4">1 · CONTACT</legend>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className={lbl} htmlFor="email">EMAIL</label><input id="email" type="email" autoComplete="email" required className={inputCls} value={f.email} onChange={set("email")} /></div>
                <div><label className={lbl} htmlFor="phone">PHONE (OPTIONAL)</label><input id="phone" type="tel" autoComplete="tel" className={inputCls} value={f.phone} onChange={set("phone")} /></div>
              </div>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="font-display tracking-[0.3em] text-sm mb-4">2 · SHIPPING ADDRESS</legend>
              <div><label className={lbl} htmlFor="name">FULL NAME</label><input id="name" autoComplete="name" required className={inputCls} value={f.name} onChange={set("name")} /></div>
              <div><label className={lbl} htmlFor="a1">ADDRESS</label><input id="a1" autoComplete="address-line1" required className={inputCls} value={f.address1} onChange={set("address1")} /></div>
              <div><label className={lbl} htmlFor="a2">APT / UNIT (OPTIONAL)</label><input id="a2" autoComplete="address-line2" className={inputCls} value={f.address2} onChange={set("address2")} /></div>
              <div className="grid grid-cols-2 sm:grid-cols-[1fr_100px_140px] gap-4">
                <div className="col-span-2 sm:col-span-1"><label className={lbl} htmlFor="city">CITY</label><input id="city" autoComplete="address-level2" required className={inputCls} value={f.city} onChange={set("city")} /></div>
                <div><label className={lbl} htmlFor="state">STATE</label><input id="state" autoComplete="address-level1" required maxLength={2} className={`${inputCls} uppercase`} value={f.state} onChange={set("state")} /></div>
                <div><label className={lbl} htmlFor="zip">ZIP</label><input id="zip" autoComplete="postal-code" inputMode="numeric" required className={inputCls} value={f.zip} onChange={set("zip")} /></div>
              </div>
            </fieldset>

            <fieldset className="space-y-3">
              <legend className="font-display tracking-[0.3em] text-sm mb-4">3 · SHIPPING METHOD</legend>
              {[
                { id: "standard" as const, label: "Standard · 5–8 business days", price: subtotalCents >= FREE_SHIPPING_OVER ? "Free" : money(STANDARD_SHIPPING), note: `Free over ${money(FREE_SHIPPING_OVER)}` },
                { id: "express" as const, label: "Express · 2–3 business days", price: money(EXPRESS_SHIPPING), note: "Hand-Cut pieces ship a few days later" },
              ].map((m) => (
                <label key={m.id} className={`flex items-center gap-4 border p-4 min-h-[56px] cursor-pointer transition-colors ${method === m.id ? "border-gold" : "border-border hover:border-foreground/40"}`}>
                  <input type="radio" name="method" className="accent-[hsl(var(--gold))] h-4 w-4" checked={method === m.id} onChange={() => setMethod(m.id)} />
                  <span className="flex-1"><span className="block text-sm">{m.label}</span><span className="block text-xs text-muted-foreground">{m.note}</span></span>
                  <span className="text-sm tabular-nums">{m.price}</span>
                </label>
              ))}
            </fieldset>
          </div>

          <aside className="border border-border p-6 space-y-4 self-start lg:sticky lg:top-24">
            <p className="font-display tracking-[0.3em] text-sm">ORDER SUMMARY</p>
            <div className="divide-y divide-border max-h-[320px] overflow-y-auto">
              {items.map((i) => (
                <div key={i.key} className="flex gap-3 py-3">
                  <div className="relative h-16 w-14 shrink-0 bg-[hsl(var(--cream))] overflow-hidden">
                    {i.image && <img src={i.image} alt="" className="h-full w-full object-cover" />}
                    <span className="absolute -top-0 -right-0 bg-gold text-black text-[10px] font-display h-5 min-w-5 px-1 flex items-center justify-center">{i.qty}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-tight line-clamp-2">{i.name}</p>
                    <p className="text-xs text-muted-foreground">{i.color ? `${i.color} · ` : ""}{i.size ? `Size ${i.size}` : "One size"}</p>
                  </div>
                  <span className="text-sm tabular-nums">{money(i.priceCents * i.qty)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm border-t border-border pt-4">
              <div className="flex justify-between"><span>Subtotal</span><span className="tabular-nums">{money(totals.subtotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="tabular-nums">{totals.shipping ? money(totals.shipping) : "Free"}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Estimated tax</span><span className="tabular-nums">{money(totals.tax)}</span></div>
              <div className="flex justify-between font-display tracking-[0.15em] text-base pt-2 border-t border-border"><span>TOTAL</span><span className="tabular-nums">{money(totals.total)}</span></div>
            </div>
            <button disabled={busy} className="w-full min-h-[52px] bg-gold text-black font-display text-xs tracking-[0.4em] hover:opacity-90 disabled:opacity-50">
              {busy ? "PLACING ORDER…" : isDemoStore ? "PLACE ORDER" : "CONTINUE TO PAYMENT"}
            </button>
            {isDemoStore ? <DemoStoreNote className="text-center" /> : <p className="text-[11px] text-muted-foreground text-center">You'll pay securely on Stripe.</p>}
          </aside>
        </form>
      </section>
    </div>
  );
}
