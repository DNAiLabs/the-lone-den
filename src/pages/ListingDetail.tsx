import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import GhostHeader from "@/components/GhostHeader";
import SiteFooter from "@/components/SiteFooter";
import DemoBanner from "@/components/DemoBanner";
import { Avatar, btnPrimary, btnGhost } from "@/components/den-ui";
import { useAuth } from "@/lib/auth";
import { fetchListing, formatPrice, categoryLabel, instagramUrl, type Listing } from "@/lib/listings";
import { isDemoMode } from "@/lib/supabase";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export default function ListingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [l, setL] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(!isDemoMode);
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const cart = useCart();

  useEffect(() => {
    if (!id) return;
    fetchListing(id).then(setL).catch(() => setL(null)).finally(() => setLoading(false));
  }, [id]);

  const seller = l?.seller;
  const ig = instagramUrl(seller?.instagram);
  const mail = seller?.contact_email
    ? `mailto:${seller.contact_email}?subject=${encodeURIComponent(`The Lone Den: ${l?.title}`)}&body=${encodeURIComponent(`Hi! Is "${l?.title}" still available?\n\n${window.location.href}`)}`
    : null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <GhostHeader />
      <section className="mx-auto max-w-[1400px] px-6 lg:px-10 pt-28 pb-16 space-y-6">
        <DemoBanner />
        <Link to="/marketplace" className="font-display text-[10px] tracking-[0.4em] text-muted-foreground hover:text-gold">← THE SHOP</Link>
        {loading ? (
          <p className="text-sm text-muted-foreground py-20">Loading…</p>
        ) : !l ? (
          <div className="border border-border py-32 text-center">
            <p className="font-display tracking-[0.3em] text-muted-foreground">THIS PIECE ISN'T HERE.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12">
            <div className="space-y-3">
              <div className="relative aspect-[3/4] bg-muted overflow-hidden">
                {l.images[active] && <img src={l.images[active]} alt={l.title} className="absolute inset-0 h-full w-full object-cover" />}
                {l.status !== "active" && (
                  <span className="absolute top-4 left-4 font-display text-xs tracking-[0.4em] text-gold bg-background/80 px-3 py-1">{l.status.toUpperCase()}</span>
                )}
              </div>
              {l.images.length > 1 && (
                <div className="grid grid-cols-6 gap-2">
                  {l.images.map((src, i) => (
                    <button key={src} onClick={() => setActive(i)} className={`aspect-square overflow-hidden border ${i === active ? "border-gold" : "border-border"}`}>
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-8">
              <div>
                <p className="font-display text-[11px] tracking-[0.5em] text-gold">
                  {(l.brand || categoryLabel(l.category)).toUpperCase()}
                </p>
                <h1 className="font-display text-4xl md:text-5xl tracking-[0.04em] leading-tight mt-2">{l.title}</h1>
                <p className="font-display text-2xl mt-4">{formatPrice(l.price_cents)}</p>
              </div>

              {l.sizes.length > 0 && (
                <div>
                  <p className="font-display text-[10px] tracking-[0.5em] text-gold mb-3">SIZES</p>
                  <div className="flex flex-wrap gap-2">
                    {l.sizes.map((s) => (
                      <button key={s} type="button" onClick={() => setSize(s)} className={`min-h-[44px] min-w-[52px] font-display text-xs tracking-[0.2em] px-3 border transition-colors ${size === s ? "border-gold text-gold" : "border-border hover:border-gold"}`}>{s}</button>
                    ))}
                  </div>
                </div>
              )}

              {l.description && <p className="text-sm leading-relaxed text-foreground/85 whitespace-pre-line">{l.description}</p>}

              <div className="space-y-3">
                <button
                  className={`${btnPrimary} w-full min-h-[52px]`}
                  disabled={l.status !== "active" || user?.id === l.seller_id}
                  onClick={() => {
                    if (l.sizes.length > 1 && !size) return toast.error("Pick a size first.");
                    cart.add({ kind: "listing", ref: l.id, name: l.title, brand: l.brand || (seller ? `@${seller.username}` : "Independent"), image: l.images[0] ?? "", priceCents: l.price_cents, size: size ?? l.sizes[0] ?? null, maxQty: 1, href: `/listing/${l.id}` });
                    toast.success("Added to cart");
                  }}
                >
                  {l.status === "sold" ? "SOLD" : "ADD TO CART"}
                </button>
                <div className="flex gap-3">
                  {mail && <a href={mail} className={`${btnGhost} flex-1`}>MESSAGE SELLER</a>}
                  {ig && <a href={ig} target="_blank" rel="noreferrer" className={`${btnGhost} flex-1`}>DM ON INSTAGRAM</a>}
                </div>
                {!mail && !ig && <p className="text-xs text-muted-foreground">This seller hasn't added contact info yet.</p>}
              </div>

              {seller && (
                <Link to={`/u/${seller.username}`} className="flex items-center gap-4 border border-border p-5 hover:border-gold transition-colors">
                  <Avatar url={seller.avatar_url} name={seller.display_name || seller.username} size={52} />
                  <div className="min-w-0">
                    <p className="font-display tracking-[0.1em]">{seller.display_name || seller.username}</p>
                    <p className="text-xs text-muted-foreground">@{seller.username} · seller page →</p>
                  </div>
                </Link>
              )}

              {user?.id === l.seller_id && (
                <Link to={`/sell/${l.id}/edit`} className={btnGhost}>EDIT THIS LISTING</Link>
              )}
            </div>
          </div>
        )}
      </section>
      <SiteFooter />
    </div>
  );
}
