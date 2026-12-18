import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import GhostHeader from "@/components/GhostHeader";
import SiteFooter from "@/components/SiteFooter";
import { btnPrimary, inputCls } from "@/components/den-ui";
import { getProductDetail, moreFromBrand } from "@/data/productDetails";
import { brands } from "@/data/products";
import { submitWaitlist } from "@/lib/submissions";
import { useMeta } from "@/lib/useMeta";
import OneOfOne, { EditionBadge } from "@/components/OneOfOne";

export default function ProductPage() {
  const { slug = "" } = useParams();
  const p = getProductDetail(slug);
  const [size, setSize] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    setSize(p && p.sizes.length === 1 ? p.sizes[0] : null);
    setJoined(false);
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  useMeta(
    p ? `${p.name} — ${p.brandName} | THE LONE DEN` : "Piece not found | THE LONE DEN",
    p ? `${p.name} by ${p.brandName}. ${p.story.split(". ")[0]}. Join the waitlist for Drop 001.` : undefined,
    p?.image,
  );

  if (!p)
    return (
      <div className="min-h-screen bg-background text-foreground">
        <GhostHeader />
        <div className="pt-40 pb-32 text-center space-y-6">
          <p className="font-display tracking-[0.3em] text-muted-foreground">THIS PIECE ISN'T IN THE DROP.</p>
          <Link to="/shop" className="text-gold font-display text-xs tracking-[0.4em]">← SHOP THE DROP</Link>
        </div>
        <SiteFooter />
      </div>
    );

  const isSa = p.brand === "sa";
  const accent = isSa ? "text-blood" : "text-gold";
  const more = moreFromBrand(p.slug, p.brand);

  const join = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Enter a valid email.");
    if (!size && p.sizes.length > 1) return toast.error("Pick a size first.");
    setBusy(true);
    await submitWaitlist(email, `${p.brandName}: ${p.name}${size ? ` (size ${size})` : ""}`);
    setBusy(false);
    setJoined(true);
    toast.success("You're on the list for this piece.");
  };

  return (
    <div className={`min-h-screen bg-background text-foreground transition-colors duration-700 ${isSa ? "" : "theme-cream"}`}>
      <GhostHeader />
      <section className="mx-auto max-w-[1400px] px-5 lg:px-10 pt-24 md:pt-28 pb-16 space-y-4">
        <Link to={`/shop?brand=${p.brand}`} className="inline-flex min-h-[44px] items-center font-display text-[10px] tracking-[0.4em] text-muted-foreground hover:text-gold">← {p.brandName.toUpperCase()}</Link>
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12">
          <div className="relative aspect-square bg-[hsl(var(--cream))] overflow-hidden lg:sticky lg:top-24 self-start">
            <img src={p.image} alt={`${p.name} by ${p.brandName}`} className="absolute inset-0 h-full w-full object-cover" />
            <span className={`absolute top-4 left-4 font-display text-[10px] tracking-[0.3em] px-3 py-1 ${isSa ? "bg-blood text-white" : "bg-navy text-gold"}`}>
              DROP 001 · COMING SOON
            </span>
            <EditionBadge edition={p.edition} className="absolute bottom-4 left-4" />
          </div>

          <div className="space-y-9">
            <div>
              <p className={`font-display text-[11px] tracking-[0.5em] ${accent}`}>{p.brandName.toUpperCase()}</p>
              <h1 className="font-display text-4xl md:text-5xl tracking-[0.04em] leading-tight mt-2">{p.name}</h1>
              <p className="font-display text-lg tracking-[0.2em] mt-4 text-foreground/80">PRICE AT LAUNCH</p>
            </div>

            <p className="text-sm leading-relaxed text-foreground/85">{p.story}</p>

            {isSa && <OneOfOne />}

            <div>
              <p className={`font-display text-[10px] tracking-[0.5em] mb-3 ${accent}`}>SIZE</p>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map((s) => (
                  <button key={s} type="button" onClick={() => setSize(s)}
                    className={`min-h-[44px] min-w-[52px] font-display text-xs tracking-[0.2em] px-4 border transition-colors ${size === s ? "border-gold text-gold" : "border-border hover:border-gold"}`}>
                    {s.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {joined ? (
              <p className="border border-gold/50 p-5 text-sm">You're on the waitlist{size ? ` for size ${size}` : ""}. We'll email you first when Drop 001 goes live.</p>
            ) : (
              <form onSubmit={join} className="space-y-3">
                <input type="email" required placeholder="your@email.com" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
                <button className={`${btnPrimary} w-full`} disabled={busy}>JOIN THE WAITLIST FOR THIS PIECE</button>
                <p className="text-xs text-muted-foreground">No checkout yet — waitlist gets first access and launch pricing.</p>
              </form>
            )}

            <div className="border-t border-border pt-8 space-y-4">
              <p className={`font-display text-[10px] tracking-[0.5em] ${accent}`}>DETAILS</p>
              <dl className="grid grid-cols-[120px_1fr] gap-y-3 text-sm">
                {p.details.map((d) => (
                  <div key={d.label} className="contents">
                    <dt className="text-muted-foreground">{d.label}</dt>
                    <dd>{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-border pt-8 space-y-4">
              <p className={`font-display text-[10px] tracking-[0.5em] ${accent}`}>SIZE CHART <span className="text-muted-foreground tracking-[0.2em]">· APPROXIMATE</span></p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border">
                  <thead>
                    <tr className="bg-card">
                      {p.chart.columns.map((c) => <th key={c} className="text-left font-display text-[10px] tracking-[0.25em] px-3 py-2 border-b border-border">{c.toUpperCase()}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {p.chart.rows.map((r) => (
                      <tr key={r[0]} className={size === r[0] ? "text-gold" : ""}>
                        {r.map((v, i) => <td key={i} className="px-3 py-2 border-b border-border/60">{v}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground">{p.chart.note} Approximate — based on standard heavyweight streetwear blanks; final specs confirmed at launch.</p>
            </div>

            <div className="border-t border-border pt-8 space-y-4">
              <p className={`font-display text-[10px] tracking-[0.5em] ${accent}`}>CARE</p>
              <ul className="text-sm space-y-2 text-foreground/85 list-disc pl-5">
                {p.care.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-14">
            <p className={`font-display text-[11px] tracking-[0.5em] mb-3 ${accent}`}>✦ MORE FROM {brands[p.brand].name.toUpperCase()}</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border mt-6">
              {more.map((m) => (
                <Link key={m.slug} to={`/product/${m.slug}`} data-reveal className="lift group bg-card block">
                  <div className="aspect-square overflow-hidden bg-[hsl(var(--cream))]">
                    <img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <p className="p-4 font-display text-sm tracking-[0.06em]">{m.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <SiteFooter />
    </div>
  );
}
