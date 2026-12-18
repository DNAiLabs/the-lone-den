import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { brands, products, type BrandId } from "@/data/products";
import wntLogo from "@/assets/brand/wnt-logo.webp";
import saLogo from "@/assets/brand/sa-logo.webp";
import OneOfOne, { EditionBadge } from "@/components/OneOfOne";
import { money } from "@/lib/cart";

type Filter = "all" | BrandId;

/** Full house-brand grid. Brand tabs sync with ?brand=wnt|sa; the SA tab flips the section to dark. */
export default function ShopTheDrop() {
  const [params, setParams] = useSearchParams();
  const fromUrl = params.get("brand");
  const [filter, setFilter] = useState<Filter>(fromUrl === "wnt" || fromUrl === "sa" ? fromUrl : "all");

  useEffect(() => {
    if (fromUrl === "wnt" || fromUrl === "sa") setFilter(fromUrl);
    else if (!fromUrl) setFilter("all");
  }, [fromUrl]);

  const choose = (f: Filter) => {
    setFilter(f);
    const next = new URLSearchParams(params);
    if (f === "all") next.delete("brand");
    else next.set("brand", f);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const dark = filter === "sa";
  const shown = filter === "all" ? products : products.filter((p) => p.brand === filter);

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "ALL" },
    { id: "wnt", label: "WOLF N THORNS" },
    { id: "sa", label: "SOFISTICATED ANARCHY" },
  ];

  return (
    <section id="shop" className={`border-t border-border transition-colors duration-700 ease-out ${dark ? "bg-black text-white" : "bg-[hsl(var(--cream))] text-black"}`}>
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-16 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-10" data-reveal>
          <div>
            <p className={`font-display text-[11px] tracking-[0.5em] mb-4 ${dark ? "text-blood" : "text-olive"}`}>✦ DROP 001 — COMING SOON</p>
            <h2 className="font-display text-5xl md:text-7xl tracking-[0.03em] leading-[0.9]">
              SHOP THE <span className="font-graffiti text-blood tracking-normal">Drop</span>
            </h2>
            <p className={`mt-4 max-w-lg text-sm leading-relaxed transition-colors duration-700 ${dark ? "text-white/65" : "text-black/65"}`}>
              Two brands, one wolf. Tap any piece for the story, sizing and details — join the waitlist and
              you'll get first access when the drop goes live.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <img src={wntLogo} alt="Wolf N Thorns logo" width={70} height={80} className={`h-20 w-auto transition-opacity duration-700 ${dark ? "opacity-40" : ""}`} loading="lazy" />
            <span className="font-display text-2xl opacity-30">×</span>
            <div className="bg-black p-2">
              <img src={saLogo} alt="Sofisticated Anarchy logo" width={48} height={64} className="h-16 w-auto" loading="lazy" />
            </div>
          </div>
        </div>

        <div className={`relative inline-flex flex-wrap gap-1 p-1 mb-10 border transition-colors duration-700 ${dark ? "border-white/15" : "border-black/15"}`} role="tablist" aria-label="Filter by brand">
          {tabs.map((t) => {
            const active = filter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => choose(t.id)}
                className={`min-h-[44px] font-display text-[10px] sm:text-[11px] tracking-[0.25em] px-4 sm:px-5 transition-all duration-500 ${
                  active
                    ? t.id === "sa"
                      ? "bg-blood text-white"
                      : dark ? "bg-white text-black" : "bg-black text-[hsl(var(--cream))]"
                    : dark ? "text-white/65 hover:text-white" : "text-black/65 hover:text-black"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {dark && (
          <div className="mb-10" data-reveal>
            <OneOfOne />
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {shown.map((p, i) => {
            const isSa = p.brand === "sa";
            return (
              <article
                key={p.slug}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${(i % 4) * 70}ms` }}
                className={`lift group flex flex-col border transition-colors duration-700 ${dark ? "bg-white/[0.04] border-white/10" : "bg-white/60 border-black/10"}`}
              >
                <Link to={`/product/${p.slug}`} className="relative block aspect-square overflow-hidden bg-[hsl(var(--sand)/0.25)]" aria-label={`View ${p.name}`}>
                  <img
                    src={p.image}
                    alt={`${p.name} by ${brands[p.brand].name}`}
                    loading="lazy"
                    width={1000}
                    height={1000}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <span className={`absolute top-2 left-2 sm:top-3 sm:left-3 font-display text-[8px] sm:text-[9px] tracking-[0.3em] px-2 py-1 ${isSa ? "bg-blood text-white" : "bg-navy text-[hsl(var(--gold))]"}`}>
                    DROP 001
                  </span>
                  <EditionBadge edition={p.edition} className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3" />
                </Link>
                <div className="flex flex-1 flex-col p-3 md:p-5">
                  <span className={`font-display text-[9px] sm:text-[10px] tracking-[0.3em] mb-1 ${isSa ? "text-blood" : "text-olive"}`}>
                    {brands[p.brand].name.toUpperCase()}
                  </span>
                  <h3 className="font-display text-base md:text-xl tracking-[0.04em] leading-tight mb-1">
                    <Link to={`/product/${p.slug}`} className="hover:underline underline-offset-4">{p.name}</Link>
                  </h3>
                  <p className="text-sm tabular-nums mb-3 opacity-80">{money(p.priceCents)}</p>
                  <Link
                    to={`/product/${p.slug}`}
                    className={`mt-auto min-h-[44px] flex items-center justify-center font-display text-[10px] md:text-[11px] tracking-[0.25em] px-3 transition-colors duration-300 ${
                      isSa ? "bg-blood text-white hover:bg-white hover:text-black" : "bg-black text-[hsl(var(--cream))] hover:bg-olive"
                    }`}
                  >
                    {p.handCut ? "VIEW 1 OF 1" : "SHOP NOW"}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
