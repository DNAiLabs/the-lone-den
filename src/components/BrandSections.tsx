import { Link } from "react-router-dom";
import { brandHref, brands, dantanaLinks, productsByBrand, type BrandId } from "@/data/products";
import ProductGrid, { type Tone } from "@/components/ProductGrid";
import OneOfOne from "@/components/OneOfOne";
import wntLogo from "@/assets/brand/wnt-logo.webp";
import saLogo from "@/assets/brand/sa-logo.webp";
import dtnWordmark from "@/assets/brand/dtn-dantana-wordmark.webp";

export const toneOf: Record<BrandId, Tone> = { wnt: "light", sa: "dark", dtn: "heather" };
export const sectionBg: Record<BrandId, string> = {
  wnt: "bg-[hsl(var(--cream))] text-black",
  sa: "bg-black text-white",
  dtn: "bg-[#2a2b2e] text-[#f1f1f1]",
};

function Heading({ brand }: { brand: BrandId }) {
  if (brand === "sa")
    return <h2 className="font-graffiti text-5xl md:text-7xl text-blood leading-[0.95]">Sofisticated Anarchy</h2>;
  if (brand === "dtn")
    return (
      <h2 className="font-display text-5xl md:text-7xl tracking-[0.04em] leading-[0.9]">
        DANTANA <span className="text-[#b9bdc3] text-3xl md:text-5xl align-middle">×</span>
        <span className="block text-2xl md:text-4xl tracking-[0.2em] text-[#c9ccd1] mt-2">LONE WOLF CHRONICLES</span>
      </h2>
    );
  return <h2 className="font-display text-5xl md:text-7xl tracking-[0.03em] leading-[0.9]">WOLF N THORNS</h2>;
}

const kicker: Record<BrandId, [string, string]> = {
  wnt: ["THE CALM WOLF", "text-olive"],
  sa: ["THE WILD WOLF", "text-blood"],
  dtn: ["☾ ARTIST MERCH · DANTANA PRILLY", "text-[#c9ccd1]"],
};

export function ShopAllButton({ brand }: { brand: BrandId }) {
  const cls =
    brand === "wnt" ? "bg-black text-[hsl(var(--cream))] hover:bg-olive"
    : brand === "sa" ? "bg-blood text-white hover:bg-white hover:text-black"
    : "bg-[#d5d8dc] text-black hover:bg-white";
  return (
    <Link to={brandHref(brand)} className={`group inline-flex min-h-[48px] items-center gap-3 px-6 font-display text-[11px] tracking-[0.3em] transition-colors ${cls}`}>
      SHOP ALL {brands[brand].short === "DANTANA" ? "DANTANA" : brands[brand].name.toUpperCase()}
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}

function SubHead({ title, note, cls }: { title: string; note: string; cls: string }) {
  return (
    <div className="mt-16 mb-8" data-reveal>
      <p className={`font-display text-[11px] tracking-[0.5em] mb-2 ${cls}`}>✦ {title}</p>
      <p className="text-sm opacity-70 max-w-xl">{note}</p>
    </div>
  );
}

/** One brand's product section. variant "shop" = a block on /shop; "page" = the body of the brand page. */
export function BrandSection({ brand, variant }: { brand: BrandId; variant: "shop" | "page" }) {
  const all = productsByBrand(brand);
  const tone = toneOf[brand];
  const [k, kCls] = kicker[brand];
  const main = brand === "sa" ? all.filter((p) => !p.handCut) : brand === "dtn" ? all.filter((p) => !p.capsule) : all;
  return (
    <section id={brands[brand].slug} className={`border-t border-black/10 ${sectionBg[brand]} ${brand === "sa" ? "grain" : ""} relative`}>
      {brand === "dtn" && <div className="absolute inset-0 moon-glow pointer-events-none" />}
      <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10 py-16 md:py-24">
        {variant === "shop" && (
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10" data-reveal>
            <div>
              <p className={`font-display text-[11px] tracking-[0.5em] mb-4 ${kCls}`}>{k}</p>
              <Heading brand={brand} />
              <p className="mt-4 max-w-lg text-sm leading-relaxed opacity-70">{brands[brand].tagline}</p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-4">
              {brand === "wnt" && <img src={wntLogo} alt="Wolf N Thorns logo" className="h-20 w-auto" loading="lazy" />}
              {brand === "sa" && <img src={saLogo} alt="Sofisticated Anarchy logo" className="h-20 w-auto" loading="lazy" />}
              {brand === "dtn" && <img src={dtnWordmark} alt="DANTANA" className="h-14 w-auto" loading="lazy" />}
              <ShopAllButton brand={brand} />
            </div>
          </div>
        )}
        {variant === "page" && <p className={`font-display text-[11px] tracking-[0.5em] mb-8 ${kCls}`}>✦ {brand === "dtn" ? "CORE LINE" : "THE COLLECTION"} · {main.length} PIECES</p>}

        {brand === "sa" && variant === "shop" && <div className="mb-10" data-reveal><OneOfOne /></div>}
        <ProductGrid items={main} tone={tone} />

        {brand === "sa" && (
          <>
            <SubHead title="ANARCHY HAND-CUT · 1 OF 1" cls="text-blood" note="Cut, ripped and distressed by hand by the designer, founder Daniel. Numbered. Only one of each exists." />
            <ProductGrid items={all.filter((p) => p.handCut)} tone={tone} />
          </>
        )}
        {brand === "dtn" && (
          <>
            <SubHead title="♊ THE GEMINI CAPSULE · TWO SIDES" cls="text-[#c9ccd1]" note="A quiet face and a loud one. Mirrored wordmarks and the split wolf: calm half, snarling half." />
            <ProductGrid items={all.filter((p) => p.capsule === "gemini")} tone={tone} />
          </>
        )}

        {variant === "shop" && <div className="mt-12 flex justify-center"><ShopAllButton brand={brand} /></div>}
        {variant === "page" && brand === "dtn" && (
          <div className="mt-16 flex flex-wrap gap-3">
            {dantanaLinks.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="min-h-[44px] inline-flex items-center px-5 border border-[#c9ccd1]/50 text-[#e4e6e9] font-display text-[11px] tracking-[0.3em] hover:bg-[#d5d8dc] hover:text-black transition-colors">
                {l.label.toUpperCase()} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
