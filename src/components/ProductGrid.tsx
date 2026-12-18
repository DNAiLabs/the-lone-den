import { Link } from "react-router-dom";
import { brands, type Product } from "@/data/products";
import { EditionBadge } from "@/components/OneOfOne";
import { money } from "@/lib/cart";
import SwapImage from "@/components/SwapImage";

export type Tone = "light" | "dark" | "heather";

const toneCls: Record<Tone, { card: string; brand: string; btn: string; badge: string }> = {
  light: { card: "bg-white/60 border-black/10", brand: "text-olive", btn: "bg-black text-[hsl(var(--cream))] hover:bg-olive", badge: "bg-navy text-[hsl(var(--gold))]" },
  dark: { card: "bg-white/[0.04] border-white/10", brand: "text-blood", btn: "bg-blood text-white hover:bg-white hover:text-black", badge: "bg-blood text-white" },
  heather: { card: "bg-white/[0.05] border-white/15", brand: "text-[#c9ccd1]", btn: "bg-[#d5d8dc] text-black hover:bg-white", badge: "bg-black/80 text-[#d5d8dc]" },
};

/** Product card grid used by /shop sections and the brand pages. */
export default function ProductGrid({ items, tone }: { items: Product[]; tone: Tone }) {
  const t = toneCls[tone];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
      {items.map((p, i) => (
        <article key={p.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 4) * 70}ms` }} className={`lift group flex flex-col border ${t.card}`}>
          <Link to={`/product/${p.slug}`} className="relative block aspect-square overflow-hidden bg-[hsl(var(--sand)/0.25)]" aria-label={`View ${p.name}`}>
            <SwapImage src={p.image} altSrc={p.gallery?.[0]} alt={`${p.name} by ${brands[p.brand].name}`} loading="lazy" width={1000} height={1000}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
            <span className={`absolute top-2 left-2 sm:top-3 sm:left-3 font-display text-[8px] sm:text-[9px] tracking-[0.3em] px-2 py-1 ${t.badge}`}>
              {p.capsule === "gemini" ? "♊ GEMINI" : "DROP 001"}
            </span>
            <EditionBadge edition={p.edition} className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3" />
          </Link>
          <div className="flex flex-1 flex-col p-3 md:p-5">
            <span className={`font-display text-[9px] sm:text-[10px] tracking-[0.3em] mb-1 ${t.brand}`}>{brands[p.brand].short}</span>
            <h3 className="font-display text-base md:text-xl tracking-[0.04em] leading-tight mb-1">
              <Link to={`/product/${p.slug}`} className="hover:underline underline-offset-4">{p.name}</Link>
            </h3>
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="text-sm tabular-nums opacity-80">{money(p.priceCents)}</p>
              <div className="flex -space-x-1" aria-label={`${p.colors.length} colors`}>
                {p.colors.slice(0, 5).map((c) => (
                  <span key={c.name} title={c.name} className="h-3.5 w-3.5 rounded-full border border-current/30 ring-1 ring-black/10" style={{ background: c.hex }} />
                ))}
              </div>
            </div>
            <Link to={`/product/${p.slug}`} className={`mt-auto min-h-[44px] flex items-center justify-center font-display text-[10px] md:text-[11px] tracking-[0.25em] px-3 transition-colors duration-300 ${t.btn}`}>
              {p.handCut ? "VIEW 1 OF 1" : "SHOP NOW"}
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
