import { Link } from "react-router-dom";
import GhostHeader from "@/components/GhostHeader";
import SiteFooter from "@/components/SiteFooter";
import { CartLine, DemoStoreNote } from "@/components/CartLines";
import { FREE_SHIPPING_OVER, STANDARD_SHIPPING, money, useCart } from "@/lib/cart";
import { isDemoStore } from "@/lib/payments";
import { useMeta } from "@/lib/useMeta";

export default function Cart() {
  const { items, subtotalCents } = useCart();
  useMeta("Cart | THE LONE DEN");
  const shipping = subtotalCents >= FREE_SHIPPING_OVER ? 0 : STANDARD_SHIPPING;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <GhostHeader />
      <section className="mx-auto max-w-[1200px] px-5 lg:px-10 pt-28 md:pt-32 pb-16">
        <h1 className="font-display text-4xl md:text-6xl tracking-[0.03em] mb-8">YOUR CART</h1>
        {items.length === 0 ? (
          <div className="border border-border py-24 text-center space-y-6">
            <p className="font-display tracking-[0.3em] text-muted-foreground">NOTHING IN HERE YET.</p>
            <Link to="/shop" className="inline-flex min-h-[48px] items-center bg-gold text-black font-display text-xs tracking-[0.4em] px-8">SHOP THE DROP</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_360px] gap-10">
            <div className="divide-y divide-border border-y border-border">
              {items.map((i) => <CartLine key={i.key} item={i} />)}
            </div>
            <aside className="border border-border p-6 space-y-4 self-start lg:sticky lg:top-24">
              <div className="flex justify-between text-sm"><span>Subtotal</span><span className="tabular-nums">{money(subtotalCents)}</span></div>
              <div className="flex justify-between text-sm"><span>Standard shipping</span><span>{shipping ? money(shipping) : "Free"}</span></div>
              <p className="text-xs text-muted-foreground">Free standard shipping over {money(FREE_SHIPPING_OVER)}. Tax calculated at checkout.</p>
              <Link to="/checkout" className="w-full min-h-[48px] flex items-center justify-center bg-gold text-black font-display text-xs tracking-[0.4em] hover:opacity-90">CHECKOUT</Link>
              <Link to="/shop" className="block text-center text-xs text-muted-foreground hover:text-gold">Keep shopping</Link>
              {isDemoStore && <DemoStoreNote className="text-center" />}
            </aside>
          </div>
        )}
      </section>
      <SiteFooter />
    </div>
  );
}
