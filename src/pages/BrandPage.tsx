import { Link, useParams } from "react-router-dom";
import GhostHeader from "@/components/GhostHeader";
import SiteFooter from "@/components/SiteFooter";
import { BrandSection } from "@/components/BrandSections";
import OneOfOne from "@/components/OneOfOne";
import { brandFromSlug, brandHref, brandOrder, brands, dantanaLinks, dantanaStory, productImage, type BrandId } from "@/data/products";
import { brandStory } from "@/data/productDetails";
import { useMeta } from "@/lib/useMeta";
import NotFound from "./NotFound";
import wntLogo from "@/assets/brand/wnt-logo.webp";
import saLogo from "@/assets/brand/sa-logo.webp";
import dtnWordmark from "@/assets/brand/dtn-dantana-wordmark.webp";
import dtnMoonWolf from "@/assets/brand/dtn-lwc-moon-wolf.webp";
import dtnGemini from "@/assets/brand/dtn-gemini-split-wolf.webp";

const theme: Record<BrandId, string> = { wnt: "theme-cream", sa: "", dtn: "theme-heather" };

function Hero({ brand }: { brand: BrandId }) {
  if (brand === "wnt")
    return (
      <section className="relative pt-28 md:pt-32 pb-16 bg-[hsl(var(--cream))] text-black overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,hsl(var(--sand)/0.55),transparent_60%)]" />
        <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10 grid md:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div data-reveal>
            <img src={wntLogo} alt="Wolf N Thorns logo" className="h-24 w-auto mb-6" />
            <p className="font-display text-[11px] tracking-[0.5em] text-olive mb-4">THE CALM WOLF</p>
            <h1 className="font-display text-6xl md:text-8xl tracking-[0.03em] leading-[0.88]">WOLF N THORNS</h1>
            <p className="mt-6 max-w-lg text-sm md:text-base leading-relaxed text-black/75">{brandStory.wnt}</p>
          </div>
          <img src={productImage("wnt-hoodie")} alt="Wolf N Thorns Gemini Crest hoodie" className="w-full max-w-[520px] justify-self-center aspect-square object-cover mix-blend-multiply" />
        </div>
      </section>
    );
  if (brand === "sa")
    return (
      <section className="relative pt-28 md:pt-32 pb-16 bg-black text-white overflow-hidden grain">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,hsl(var(--blood)/0.3),transparent_60%)]" />
        <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10 grid md:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div data-reveal>
            <img src={saLogo} alt="Sofisticated Anarchy logo" className="h-24 w-auto mb-6" />
            <p className="font-display text-[11px] tracking-[0.5em] text-blood mb-4">THE WILD WOLF</p>
            <h1 className="font-graffiti text-6xl md:text-8xl text-blood leading-[0.9]">Sofisticated Anarchy</h1>
            <p className="mt-6 max-w-lg text-sm md:text-base leading-relaxed text-white/75">{brandStory.sa}</p>
            <div className="mt-8 max-w-lg"><OneOfOne /></div>
          </div>
          <img src={productImage("sa-jacket-handcut")} alt="Anarchy Hand-Cut denim trucker" className="w-full max-w-[520px] justify-self-center aspect-square object-cover" />
        </div>
      </section>
    );
  return (
    <section className="relative pt-28 md:pt-32 pb-16 bg-[#232427] text-[#f1f1f1] overflow-hidden">
      <div className="absolute inset-0 moon-glow" />
      <div className="absolute right-[8%] top-24 h-40 w-40 md:h-64 md:w-64 rounded-full bg-[radial-gradient(circle_at_40%_40%,#f4f4f2,#c9ccd1_55%,#8d9096)] opacity-20 blur-[1px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10 grid md:grid-cols-[1.1fr_1fr] gap-10 items-center">
        <div data-reveal>
          <img src={dtnWordmark} alt="DANTANA" className="h-16 md:h-20 w-auto mb-6" />
          <p className="font-display text-[11px] tracking-[0.5em] text-[#c9ccd1] mb-4">☾ ARTIST MERCH · DANTANA PRILLY</p>
          <h1 className="font-display text-5xl md:text-7xl tracking-[0.04em] leading-[0.9]">LONE WOLF<br />CHRONICLES</h1>
          <p className="mt-6 max-w-lg text-sm md:text-base leading-relaxed text-white/75">{dantanaStory}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {dantanaLinks.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="min-h-[44px] inline-flex items-center px-5 border border-[#c9ccd1]/50 font-display text-[11px] tracking-[0.3em] hover:bg-[#d5d8dc] hover:text-black transition-colors">
                {l.label.toUpperCase()} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 items-end justify-self-center max-w-[520px]">
          <img src={dtnMoonWolf} alt="LWC moon wolf badge" className="w-full h-auto" />
          <img src={dtnGemini} alt="Gemini split wolf" className="w-full h-auto" />
        </div>
      </div>
    </section>
  );
}

export default function BrandPage() {
  const { slug = "" } = useParams();
  const brand = brandFromSlug(slug);
  useMeta(
    brand ? `${brands[brand].name} | THE LONE DEN` : "Not found | THE LONE DEN",
    brand ? `${brands[brand].name}: ${brands[brand].tagline}` : undefined,
  );
  if (!brand) return <NotFound />;
  const others = brandOrder.filter((b) => b !== brand);
  return (
    <div className={`min-h-screen bg-background text-foreground ${theme[brand]}`}>
      <GhostHeader />
      <Hero brand={brand} />
      <BrandSection brand={brand} variant="page" />
      <section className="border-t border-border">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-12 flex flex-wrap items-center gap-3">
          <span className="font-display text-[11px] tracking-[0.4em] text-muted-foreground mr-2">MORE IN THE DEN</span>
          {others.map((b) => (
            <Link key={b} to={brandHref(b)} className="min-h-[44px] inline-flex items-center px-5 border border-border font-display text-[11px] tracking-[0.3em] hover:border-gold hover:text-gold">{brands[b].short}</Link>
          ))}
          <Link to="/shop" className="min-h-[44px] inline-flex items-center px-5 border border-border font-display text-[11px] tracking-[0.3em] hover:border-gold hover:text-gold">FULL STORE</Link>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
