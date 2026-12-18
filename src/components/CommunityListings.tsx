import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ListingCard, btnGhost } from "@/components/den-ui";
import DemoBanner from "@/components/DemoBanner";
import { fetchActiveListings, LISTING_CATEGORIES, categoryLabel, type Listing } from "@/lib/listings";
import { isDemoMode } from "@/lib/supabase";

/** Seller listings from the database, shown after the house brands on /marketplace. */
export default function CommunityListings() {
  const [cat, setCat] = useState<string | null>(null);
  const [items, setItems] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(!isDemoMode);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (isDemoMode) return;
    setLoading(true);
    fetchActiveListings(cat)
      .then((r) => { setItems(r); setErr(null); })
      .catch((e) => setErr((e as Error).message))
      .finally(() => setLoading(false));
  }, [cat]);

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 py-14 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-display text-[11px] tracking-[0.5em] text-gold mb-3">✦ FROM THE PACK</p>
            <h2 className="font-display text-4xl md:text-5xl tracking-[0.04em] leading-none">INDEPENDENT SELLERS</h2>
          </div>
          <Link to="/sell/new" className={btnGhost}>+ SELL A PIECE</Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {[null, ...LISTING_CATEGORIES].map((c) => (
            <button key={c ?? "all"} onClick={() => setCat(c)}
              className={`font-display text-[10px] tracking-[0.3em] px-3 py-2 border transition-colors ${cat === c ? "border-gold text-gold" : "border-border text-foreground/80 hover:border-gold"}`}>
              {c ? categoryLabel(c).toUpperCase() : "ALL"}
            </button>
          ))}
        </div>

        <DemoBanner />
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading…</p>
        ) : err ? (
          <p className="text-sm text-destructive">Couldn't load listings: {err}</p>
        ) : items.length === 0 ? (
          <div className="border border-border py-20 text-center">
            <p className="font-display tracking-[0.3em] text-muted-foreground">
              {isDemoMode ? "SELLER LISTINGS APPEAR HERE." : "NO PIECES HERE YET. BE THE FIRST."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border">
            {items.map((l) => <ListingCard key={l.id} l={l} />)}
          </div>
        )}
      </div>
    </section>
  );
}
