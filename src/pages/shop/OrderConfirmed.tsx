import { Link } from "react-router-dom";
import GhostHeader from "@/components/GhostHeader";
import SiteFooter from "@/components/SiteFooter";
import { DemoStoreNote } from "@/components/CartLines";
import { money } from "@/lib/cart";
import { lastOrder } from "@/lib/payments";
import { useMeta } from "@/lib/useMeta";

export default function OrderConfirmed() {
  useMeta("Order confirmed | THE LONE DEN");
  const o = lastOrder();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <GhostHeader />
      <section className="mx-auto max-w-2xl px-5 pt-32 pb-20 text-center">
        <p className="font-display text-[11px] tracking-[0.5em] text-gold mb-4">✦ WELCOME TO THE PACK</p>
        <h1 className="font-display text-4xl md:text-6xl tracking-[0.03em] leading-none">ORDER CONFIRMED</h1>
        {o ? (
          <>
            <p className="mt-6 text-sm text-muted-foreground">Order <span className="text-foreground font-display tracking-[0.2em]">{o.orderNumber}</span> · a confirmation would go to {o.contact.email}</p>
            <div className="mt-10 border border-border text-left divide-y divide-border">
              {o.items.map((i) => (
                <div key={i.key} className="flex items-center gap-4 p-4">
                  <div className="h-16 w-14 shrink-0 bg-[hsl(var(--cream))] overflow-hidden">{i.image && <img src={i.image} alt="" className="h-full w-full object-cover" />}</div>
                  <div className="flex-1 min-w-0"><p className="text-sm truncate">{i.name}</p><p className="text-xs text-muted-foreground">{i.color ? `${i.color} · ` : ""}{i.size ? `Size ${i.size} · ` : ""}Qty {i.qty}</p></div>
                  <span className="text-sm tabular-nums">{money(i.priceCents * i.qty)}</span>
                </div>
              ))}
              <div className="p-4 space-y-1 text-sm">
                <div className="flex justify-between"><span>Shipping ({o.method})</span><span>{o.totals.shipping ? money(o.totals.shipping) : "Free"}</span></div>
                <div className="flex justify-between text-muted-foreground"><span>Estimated tax</span><span>{money(o.totals.tax)}</span></div>
                <div className="flex justify-between font-display tracking-[0.15em] pt-2"><span>TOTAL</span><span>{money(o.totals.total)}</span></div>
              </div>
              <div className="p-4 text-sm text-muted-foreground">Ships to {o.shipping.name}, {o.shipping.address1}{o.shipping.address2 ? `, ${o.shipping.address2}` : ""}, {o.shipping.city}, {o.shipping.state} {o.shipping.zip}</div>
            </div>
          </>
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">Thanks for your order.</p>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/shop" className="inline-flex min-h-[48px] items-center bg-gold text-black font-display text-xs tracking-[0.4em] px-8">KEEP SHOPPING</Link>
          <Link to="/" className="inline-flex min-h-[48px] items-center border border-border font-display text-xs tracking-[0.4em] px-8 hover:border-gold hover:text-gold">HOME</Link>
        </div>
        {o?.demo && <DemoStoreNote className="mt-6" />}
      </section>
      <SiteFooter />
    </div>
  );
}
