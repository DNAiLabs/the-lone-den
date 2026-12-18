import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import GhostHeader from "@/components/GhostHeader";
import SiteFooter from "@/components/SiteFooter";
import CommunityListings from "@/components/CommunityListings";
import { BrandSection } from "@/components/BrandSections";
import { brandHref, productImage, type BrandId } from "@/data/products";
import { useMeta } from "@/lib/useMeta";
import wntLogo from "@/assets/brand/wnt-logo.webp";
import saLogo from "@/assets/brand/sa-logo.webp";
import dtnWordmark from "@/assets/brand/dtn-dantana-wordmark.webp";

function MarqueeStrip() {
  const items = ["WOLF N THORNS", "SOFISTICATED ANARCHY", "ANARCHY HAND-CUT · 1 OF 1", "DANTANA × LONE WOLF CHRONICLES", "DROP 001 COMING SOON", "INDEPENDENT DESIGNERS"];
  return (
    <div className="overflow-hidden border-y border-border bg-black text-[hsl(var(--cream))] py-3" aria-hidden="true">
      <div className="marquee-track flex w-max gap-10 font-display text-xs md:text-sm tracking-[0.4em] whitespace-nowrap">
        {[0, 1].map((k) => (
          <span key={k} className="flex gap-10">
            {items.map((t) => (
              <span key={t} className="flex gap-10">
                <span className={t.startsWith("SOFISTICATED") ? "text-blood" : t.startsWith("DANTANA") ? "text-[#c9ccd1]" : ""}>{t}</span>
                <span className="text-gold">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Split hero: cream Wolf N Thorns half, black Sofisticated Anarchy half. */
function SplitHero() {
  return (
    <section className="relative grid md:grid-cols-2 min-h-[78svh]">
      <Link to={brandHref("wnt")} className="group relative bg-[hsl(var(--cream))] text-black flex flex-col justify-end px-6 lg:px-12 pt-24 pb-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,hsl(var(--sand)/0.55),transparent_65%)]" />
        <img src={productImage("wnt-hoodie")} alt="" className="relative mx-auto w-full max-w-[360px] aspect-square object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105" />
        <div className="relative mt-4">
          <img src={wntLogo} alt="Wolf N Thorns" className="h-14 w-auto mb-3" />
          <p className="font-display text-[11px] tracking-[0.5em] text-olive">THE CALM WOLF</p>
          <p className="font-display text-3xl md:text-4xl tracking-[0.04em] mt-1">WOLF N THORNS <span className="inline-block transition-transform group-hover:translate-x-1">→</span></p>
        </div>
      </Link>
      <Link to={brandHref("sa")} className="group relative bg-black text-white flex flex-col justify-end px-6 lg:px-12 pt-10 md:pt-24 pb-10 overflow-hidden grain">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,hsl(var(--blood)/0.28),transparent_60%)]" />
        <img src={productImage("sa-hoodie")} alt="" className="relative mx-auto w-full max-w-[360px] aspect-square object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="relative mt-4 md:text-right">
          <img src={saLogo} alt="Sofisticated Anarchy" className="h-14 w-auto mb-3 md:ml-auto" />
          <p className="font-display text-[11px] tracking-[0.5em] text-blood">THE WILD WOLF</p>
          <p className="font-graffiti text-4xl md:text-5xl text-blood mt-1">Sofisticated Anarchy →</p>
        </div>
      </Link>
      <div className="md:absolute md:left-1/2 md:top-28 md:-translate-x-1/2 z-10 flex justify-center px-4 py-6 md:py-0 bg-black md:bg-transparent">
        <div className="text-center bg-black/90 md:bg-black/85 border border-white/10 text-white px-6 md:px-10 py-5 md:py-6 shadow-2xl">
          <p className="font-display text-[11px] tracking-[0.5em] text-gold mb-2">✦ INSIDE THE DEN</p>
          <h1 className="font-display text-5xl md:text-7xl tracking-[0.03em] leading-[0.9]">THE SHOP</h1>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-[10px] font-display tracking-[0.3em]">
            <a href="#wolf-n-thorns" className="min-h-[40px] inline-flex items-center px-3 border border-white/20 hover:border-gold hover:text-gold">WNT</a>
            <a href="#sofisticated-anarchy" className="min-h-[40px] inline-flex items-center px-3 border border-white/20 hover:border-blood hover:text-blood">SA</a>
            <a href="#dantana" className="min-h-[40px] inline-flex items-center px-3 border border-white/20 hover:border-[#c9ccd1]">DANTANA</a>
            <a href="#designers" className="min-h-[40px] inline-flex items-center px-3 border border-white/20 hover:border-gold hover:text-gold">DESIGNERS</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function DantanaBand() {
  return (
    <Link to={brandHref("dtn")} className="group block bg-[#2a2b2e] text-[#f1f1f1] border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img src={dtnWordmark} alt="DANTANA" className="h-8 w-auto" />
          <span className="font-display text-[11px] tracking-[0.4em] text-[#c9ccd1]">× LONE WOLF CHRONICLES · ARTIST MERCH</span>
        </div>
        <span className="font-display text-[11px] tracking-[0.3em] group-hover:text-white text-[#c9ccd1]">SHOP DANTANA →</span>
      </div>
    </Link>
  );
}

const legacy: Record<string, BrandId> = { wnt: "wnt", sa: "sa", dtn: "dtn" };

export default function Shop() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const old = params.get("brand");
  useMeta("Shop | THE LONE DEN", "The full Lone Den store: Wolf N Thorns, Sofisticated Anarchy, Anarchy Hand-Cut 1-of-1s, DANTANA x Lone Wolf Chronicles and independent designers.");

  // Old ?brand= links now live on the brand pages.
  useEffect(() => {
    if (old && legacy[old]) nav(brandHref(legacy[old]), { replace: true });
  }, [old, nav]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <GhostHeader />
      <SplitHero />
      <DantanaBand />
      <MarqueeStrip />
      <BrandSection brand="wnt" variant="shop" />
      <BrandSection brand="sa" variant="shop" />
      <BrandSection brand="dtn" variant="shop" />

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
