import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { PageShell, RequireAuth, btnPrimary, btnGhost } from "@/components/den-ui";
import { useAuth } from "@/lib/auth";
import { supabase, isDemoMode } from "@/lib/supabase";
import { fetchMyListings, formatPrice, removeImageByUrl, type Listing, type ListingStatus } from "@/lib/listings";

function List() {
  const { user } = useAuth();
  const [items, setItems] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(!isDemoMode);

  const load = async () => {
    if (!user) return;
    try {
      setItems(await fetchMyListings(user.id));
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const setStatus = async (l: Listing, status: ListingStatus) => {
    if (!supabase) return;
    const { error } = await supabase.from("listings").update({ status }).eq("id", l.id);
    if (error) return toast.error(error.message);
    setItems((xs) => xs.map((x) => (x.id === l.id ? { ...x, status } : x)));
  };

  const remove = async (l: Listing) => {
    if (!supabase || !confirm(`Delete "${l.title}"? This can't be undone.`)) return;
    const { error } = await supabase.from("listings").delete().eq("id", l.id);
    if (error) return toast.error(error.message);
    l.images.forEach((u) => removeImageByUrl(u));
    setItems((xs) => xs.filter((x) => x.id !== l.id));
    toast.success("Listing deleted.");
  };

  if (loading) return <p className="text-sm text-muted-foreground">Loading…</p>;
  if (!items.length)
    return (
      <div className="border border-border py-20 text-center space-y-6">
        <p className="font-display tracking-[0.3em] text-muted-foreground">NOTHING LISTED YET.</p>
        <Link to="/sell/new" className={btnPrimary}>POST YOUR FIRST PIECE</Link>
      </div>
    );

  return (
    <div className="divide-y divide-border border border-border">
      {items.map((l) => (
        <div key={l.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4">
          <Link to={`/listing/${l.id}`} className="flex items-center gap-4 flex-1 min-w-0">
            <div className="h-20 w-16 bg-muted shrink-0 overflow-hidden">
              {l.images[0] && <img src={l.images[0]} alt="" className="h-full w-full object-cover" />}
            </div>
            <div className="min-w-0">
              <p className="font-display tracking-[0.06em] truncate">{l.title}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {formatPrice(l.price_cents)} · <span className={l.status === "active" ? "text-gold" : ""}>{l.status.toUpperCase()}</span>
              </p>
            </div>
          </Link>
          <div className="flex flex-wrap gap-2">
            <Link to={`/sell/${l.id}/edit`} className={btnGhost}>EDIT</Link>
            {l.status === "sold" ? (
              <button className={btnGhost} onClick={() => setStatus(l, "active")}>RELIST</button>
            ) : (
              <button className={btnGhost} onClick={() => setStatus(l, "sold")}>MARK SOLD</button>
            )}
            <button className={`${btnGhost} hover:!border-destructive hover:!text-destructive`} onClick={() => remove(l)}>DELETE</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function MyListings() {
  return (
    <RequireAuth>
      <PageShell kicker="SELLER DASHBOARD" title="MY LISTINGS" sub={<Link to="/sell/new" className="text-gold hover:underline">+ Post a new piece</Link>}>
        <List />
      </PageShell>
    </RequireAuth>
  );
}
