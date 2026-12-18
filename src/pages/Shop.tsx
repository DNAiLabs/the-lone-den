import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import GhostHeader from "@/components/GhostHeader";
import SiteFooter from "@/components/SiteFooter";
import ShopTheDrop from "@/components/ShopTheDrop";
import CommunityListings from "@/components/CommunityListings";
import { useMeta } from "@/lib/useMeta";

function MarqueeStrip() {
  const items = ["WOLF N THORNS", "SOFISTICATED ANARCHY", "ANARCHY HAND-CUT · 1 OF 1", "DROP 001 COMING SOON", "INDEPENDENT DESIGNERS", "DEN GOODS SOON"];
  return (
    <div className="overflow-hidden border-y border-border bg-black text-[hsl(var(--cream))] py-3" aria-hidden="true">
      <div className="marquee-track flex w-max gap-10 font-display text-xs md:text-sm tracking-[0.4em] whitespace-nowrap">
        {[0, 1].map((k) => (
          <span key={k} className="flex gap-10">
            {items.map((t) => (
              <span key={t} className="flex gap-10">
                <span className={t.startsWith("SOFISTICATED") ? "text-blood" : ""}>{t}</span>
                <span className="text-gold">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Shop() {
  const [params] = useSearchParams();
  const brand = params.get("brand");
  useMeta(
    brand === "sa" ? "Sofisticated Anarchy | THE LONE DEN" : brand === "wnt" ? "Wolf N Thorns | THE LONE DEN" : "Shop | THE LONE DEN",
    "The full Lone Den store: Wolf N Thorns, Sofisticated Anarchy, Anarchy Hand-Cut 1-of-1s and independent designers.",
  );

  useEffect(() => {
    if (brand) document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [brand]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <GhostHeader />
      <section className="pt-28 md:pt-32 pb-10">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10" data-reveal>
          <p className="font-display text-[11px] tracking-[0.5em] text-gold mb-4">✦ INSIDE THE DEN</p>
          <h1 className="font-display text-5xl md:text-8xl tracking-[0.03em] leading-[0.9]">THE SHOP</h1>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link to="/shop?brand=wnt" className="min-h-[44px] inline-flex items-center px-5 bg-[hsl(var(--cream))] text-black font-display text-[11px] tracking-[0.3em]">WOLF N THORNS</Link>
            <Link to="/shop?brand=sa" className="min-h-[44px] inline-flex items-center px-5 bg-blood text-white font-display text-[11px] tracking-[0.3em]">SOFISTICATED ANARCHY</Link>
            <a href="#designers" className="min-h-[44px] inline-flex items-center px-5 border border-border font-display text-[11px] tracking-[0.3em] hover:border-gold hover:text-gold">DESIGNERS</a>
          </div>
        </div>
      </section>
      <MarqueeStrip />
      <ShopTheDrop />

      {/* DEN GOODS placeholder */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-14" data-reveal>
          <div className="border border-dashed border-gold/40 p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="font-display text-[11px] tracking-[0.5em] text-gold mb-3">✦ DEN GOODS — COMING SOON</p>
              <h2 className="font-display text-3xl md:text-5xl tracking-[0.03em] leading-none">VINYL. RECORD PLAYERS. LIFESTYLE.</h2>
              <p className="mt-3 text-sm text-muted-foreground max-w-lg">Accessories and lifestyle goods picked and sold by The Lone Den itself.</p>
            </div>
            <span className="font-display text-[11px] tracking-[0.4em] text-foreground/50">SOON</span>
          </div>
        </div>
      </section>

      <div id="designers">
        <CommunityListings />
      </div>
      <SiteFooter />
    </div>
  );
}
