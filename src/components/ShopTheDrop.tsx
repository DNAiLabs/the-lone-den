import { useState } from "react";
import { brands, products, type BrandId } from "@/data/products";
import wntLogo from "@/assets/brand/wnt-logo.webp";
import saLogo from "@/assets/brand/sa-logo.webp";

type Filter = "all" | BrandId;

export default function ShopTheDrop({ onWaitlist }: { onWaitlist: (productName: string) => void }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? products : products.filter((p) => p.brand === filter);

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "ALL" },
    { id: "wnt", label: "WOLF N THORNS" },
    { id: "sa", label: "SOFISTICATED ANARCHY" },
  ];

  return (
    <section id="shop" className="border-t border-border bg-[hsl(var(--cream))] text-black">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div>
            <p className="font-display text-[11px] tracking-[0.5em] text-olive mb-4">✦ DROP 001 — COMING SOON</p>
            <h2 className="font-display text-5xl md:text-7xl tracking-[0.03em] leading-[0.9]">
              SHOP THE <span className="font-graffiti text-blood tracking-normal">Drop</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm text-black/65 leading-relaxed">
              Two brands, one wolf. Pieces are in final sampling — join the waitlist on anything you
              want and you'll get first access when the drop goes live.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <img src={wntLogo} alt="Wolf N Thorns logo" className="h-20 w-auto" loading="lazy" />
            <span className="font-display text-2xl text-black/30">×</span>
            <div className="bg-black p-2">
              <img src={saLogo} alt="Sofisticated Anarchy logo" className="h-16 w-auto" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter by brand">
          {tabs.map((t) => {
            const active = filter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(t.id)}
                className={`font-display text-[11px] tracking-[0.3em] px-5 py-3 border transition-colors duration-300 ${
                  active
                    ? t.id === "sa"
                      ? "bg-blood text-white border-blood"
                      : "bg-black text-[hsl(var(--cream))] border-black"
                    : "border-black/25 text-black/70 hover:border-black hover:text-black"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {shown.map((p) => {
            const isSa = p.brand === "sa";
            return (
              <article key={p.slug} className="group flex flex-col bg-white/60 border border-black/10">
                <div className="relative aspect-square overflow-hidden bg-[hsl(var(--sand)/0.25)]">
                  <img
                    src={p.image}
                    alt={`${p.name} by ${brands[p.brand].name}`}
                    loading="lazy"
                    width={1000}
                    height={1000}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span
                    className={`absolute top-3 left-3 font-display text-[9px] tracking-[0.3em] px-2 py-1 ${
                      isSa ? "bg-blood text-white" : "bg-navy text-[hsl(var(--gold))]"
                    }`}
                  >
                    COMING SOON
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4 md:p-5">
                  <span className={`font-display text-[10px] tracking-[0.35em] mb-1 ${isSa ? "text-blood" : "text-olive"}`}>
                    {brands[p.brand].name.toUpperCase()}
                  </span>
                  <h3 className="font-display text-lg md:text-xl tracking-[0.04em] leading-tight mb-4">{p.name}</h3>
                  <button
                    type="button"
                    onClick={() => onWaitlist(`${brands[p.brand].name}: ${p.name}`)}
                    className={`mt-auto font-display text-[10px] md:text-[11px] tracking-[0.3em] px-4 py-3 transition-colors duration-300 ${
                      isSa ? "bg-black text-white hover:bg-blood" : "bg-black text-[hsl(var(--cream))] hover:bg-olive"
                    }`}
                  >
                    JOIN THE WAITLIST
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
