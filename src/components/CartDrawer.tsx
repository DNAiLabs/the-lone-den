import { Link, useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { CartLine, DemoStoreNote } from "@/components/CartLines";
import { FREE_SHIPPING_OVER, money, useCart } from "@/lib/cart";
import { isDemoStore } from "@/lib/payments";

export default function CartDrawer() {
  const { items, open, setOpen, subtotalCents, count } = useCart();
  const nav = useNavigate();
  const toFree = FREE_SHIPPING_OVER - subtotalCents;
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0 bg-background text-foreground border-border">
        <SheetHeader className="px-5 pt-5 pb-3 border-b border-border text-left">
          <SheetTitle className="font-display tracking-[0.3em] text-base">YOUR CART {count > 0 && <span className="text-gold">({count})</span>}</SheetTitle>
          <SheetDescription className="text-xs">
            {items.length === 0 ? "Nothing in here yet." : toFree > 0 ? `You're ${money(toFree)} away from free shipping.` : "You've unlocked free standard shipping."}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-5 divide-y divide-border">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-5">
              <p className="font-display tracking-[0.3em] text-muted-foreground text-sm">THE DEN IS QUIET.</p>
              <Link to="/shop" onClick={close} className="inline-flex min-h-[44px] items-center bg-gold text-black font-display text-[11px] tracking-[0.35em] px-6">SHOP THE DROP</Link>
            </div>
          ) : (
            items.map((i) => <CartLine key={i.key} item={i} compact onNavigate={close} />)
          )}
        </div>
        {items.length > 0 && (
          <div className="border-t border-border px-5 py-5 space-y-3" style={{ paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}>
            <div className="flex justify-between font-display tracking-[0.2em] text-sm">
              <span>SUBTOTAL</span><span className="tabular-nums">{money(subtotalCents)}</span>
            </div>
            <p className="text-xs text-muted-foreground">Shipping and tax calculated at checkout.</p>
            <button onClick={() => { close(); nav("/checkout"); }} className="w-full min-h-[48px] bg-gold text-black font-display text-xs tracking-[0.4em] hover:opacity-90">CHECKOUT</button>
            <button onClick={() => { close(); nav("/cart"); }} className="w-full min-h-[44px] border border-border font-display text-[11px] tracking-[0.35em] hover:border-gold hover:text-gold">VIEW CART</button>
            {isDemoStore && <DemoStoreNote className="text-center" />}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
