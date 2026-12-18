import { Link } from "react-router-dom";
import { Minus, Plus, X } from "lucide-react";
import { money, useCart, type CartItem } from "@/lib/cart";

export function CartLine({ item, onNavigate, compact }: { item: CartItem; onNavigate?: () => void; compact?: boolean }) {
  const { setQty, remove } = useCart();
  const locked = (item.maxQty ?? 10) <= 1;
  return (
    <div className="flex gap-3 py-4">
      <Link to={item.href} onClick={onNavigate} className={`${compact ? "h-20 w-16" : "h-28 w-24"} shrink-0 overflow-hidden bg-[hsl(var(--cream))]`}>
        {item.image && <img src={item.image} alt="" width={96} height={112} className="h-full w-full object-cover" />}
      </Link>
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-display text-[9px] tracking-[0.3em] text-gold truncate">{item.brand.toUpperCase()}</p>
            <Link to={item.href} onClick={onNavigate} className="font-display text-sm tracking-[0.04em] leading-tight hover:underline line-clamp-2">{item.name}</Link>
            <p className="text-xs text-muted-foreground mt-1">{item.color ? `${item.color} · ` : ""}{item.size ? `Size ${item.size}` : "One size"}{locked && " · 1 of 1"}</p>
          </div>
          <button onClick={() => remove(item.key)} aria-label={`Remove ${item.name}`} className="h-11 w-11 -mr-3 -mt-3 flex items-center justify-center text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-auto flex items-center justify-between">
          {locked ? (
            <span className="text-xs text-muted-foreground">Qty 1</span>
          ) : (
            <div className="flex items-center border border-border">
              <button onClick={() => setQty(item.key, item.qty - 1)} aria-label="Decrease quantity" className="h-10 w-10 flex items-center justify-center hover:text-gold"><Minus className="h-3.5 w-3.5" /></button>
              <span className="w-8 text-center text-sm tabular-nums">{item.qty}</span>
              <button onClick={() => setQty(item.key, item.qty + 1)} aria-label="Increase quantity" className="h-10 w-10 flex items-center justify-center hover:text-gold"><Plus className="h-3.5 w-3.5" /></button>
            </div>
          )}
          <span className="font-display text-sm tabular-nums">{money(item.priceCents * item.qty)}</span>
        </div>
      </div>
    </div>
  );
}

export function DemoStoreNote({ className = "" }: { className?: string }) {
  return <p className={`text-[11px] text-muted-foreground ${className}`}>Demo store — no payment taken.</p>;
}
