import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { PageShell, RequireAuth, inputCls, labelCls, btnPrimary, btnGhost } from "@/components/den-ui";
import { useAuth } from "@/lib/auth";
import { supabase, isDemoMode } from "@/lib/supabase";
import {
  LISTING_CATEGORIES, ADMIN_CATEGORIES, SIZE_OPTIONS, MAX_PHOTOS, categoryLabel, fetchListing, uploadImage,
  type ListingCategory, type ListingStatus,
} from "@/lib/listings";

/** A photo is either already uploaded (url) or a local file waiting for upload (file + preview). */
type Photo = { url?: string; file?: File; preview: string };

function Editor() {
  const { id } = useParams();
  const editing = !!id;
  const nav = useNavigate();
  const { user, profile } = useAuth();
  const cats = profile?.is_admin ? [...LISTING_CATEGORIES, ...ADMIN_CATEGORIES] : LISTING_CATEGORIES;
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState<ListingCategory>("hoodie");
  const [price, setPrice] = useState("");
  const [sizes, setSizes] = useState<string[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [status, setStatus] = useState<ListingStatus>("active");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");

  useEffect(() => {
    if (!id) return;
    fetchListing(id).then((l) => {
      if (!l) return;
      if (user && l.seller_id !== user.id) {
        toast.error("You can only edit your own listings.");
        return nav("/account/listings", { replace: true });
      }
      setTitle(l.title);
      setDescription(l.description ?? "");
      setBrand(l.brand ?? "");
      setCategory(l.category);
      setPrice(String(l.price_cents / 100));
      setSizes(l.sizes ?? []);
      setPhotos((l.images ?? []).map((url) => ({ url, preview: url })));
      setStatus(l.status);
    });
  }, [id, user, nav]);

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const room = MAX_PHOTOS - photos.length;
    const picked = Array.from(files).filter((f) => f.type.startsWith("image/")).slice(0, room);
    if (files.length > room) toast.message(`Max ${MAX_PHOTOS} photos — extra ones were skipped.`);
    setPhotos((p) => [...p, ...picked.map((file) => ({ file, preview: URL.createObjectURL(file) }))]);
  };
  const removePhoto = (i: number) => setPhotos((p) => p.filter((_, j) => j !== i));
  const makeHero = (i: number) => setPhotos((p) => [p[i], ...p.filter((_, j) => j !== i)]);
  const toggleSize = (s: string) => setSizes((xs) => (xs.includes(s) ? xs.filter((x) => x !== s) : [...xs, s]));

  const onSubmit = async (e: FormEvent, asDraft = false) => {
    e.preventDefault();
    if (!supabase || !user) return;
    const cents = Math.round(parseFloat(price) * 100);
    if (!title.trim()) return toast.error("Add a title.");
    if (!Number.isFinite(cents) || cents < 0) return toast.error("Add a valid price.");
    if (!photos.length) return toast.error("Add at least one photo.");
    setBusy(true);
    try {
      const urls: string[] = [];
      for (let i = 0; i < photos.length; i++) {
        const p = photos[i];
        setProgress(`Uploading photo ${i + 1} of ${photos.length}…`);
        urls.push(p.url ?? (await uploadImage(user.id, p.file!)));
      }
      setProgress("Saving…");
      const row = {
        seller_id: user.id,
        title: title.trim(),
        description: description.trim() || null,
        brand: brand.trim() || null,
        category,
        price_cents: cents,
        sizes,
        images: urls,
        status: asDraft ? "draft" : status === "draft" ? "active" : status,
      };
      const res = editing
        ? await supabase.from("listings").update(row).eq("id", id!).select("id").single()
        : await supabase.from("listings").insert(row).select("id").single();
      if (res.error) throw res.error;
      toast.success(asDraft ? "Draft saved." : editing ? "Listing updated." : "Your piece is live.");
      nav(asDraft ? "/account/listings" : `/listing/${res.data.id}`);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
      setProgress("");
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
      <div>
        <div className="flex items-center justify-between mb-6">
          <p className="font-display text-[11px] tracking-[0.5em] text-gold">PHOTOS</p>
          <p className="font-display text-[10px] tracking-[0.3em] text-muted-foreground">{photos.length}/{MAX_PHOTOS} · FIRST = COVER</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-border">
          {photos.map((p, i) => (
            <div key={p.preview} className="relative aspect-square bg-card overflow-hidden group">
              <img src={p.preview} alt={`Photo ${i + 1}`} className="absolute inset-0 h-full w-full object-cover" />
              {i === 0 && <span className="absolute top-2 left-2 font-display text-[9px] tracking-[0.4em] text-gold border border-gold/60 bg-background/60 px-2 py-0.5">COVER</span>}
              <div className="absolute bottom-2 right-2 flex gap-1">
                {i > 0 && <button type="button" onClick={() => makeHero(i)} className="bg-background/80 px-2 py-1 font-display text-[9px] tracking-[0.3em] hover:text-gold">COVER</button>}
                <button type="button" onClick={() => removePhoto(i)} className="bg-background/80 px-2 py-1 font-display text-[9px] tracking-[0.3em] hover:text-destructive">REMOVE</button>
              </div>
            </div>
          ))}
          {photos.length < MAX_PHOTOS && (
            <label className="relative aspect-square bg-card cursor-pointer flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-gold transition-colors">
              <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
              <span className="font-display text-3xl">+</span>
              <span className="font-display text-[10px] tracking-[0.4em]">ADD PHOTOS</span>
            </label>
          )}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Real photos of the real piece. We shrink them automatically before upload.</p>
      </div>

      <aside className="space-y-7">
        <div>
          <label className={labelCls}>TITLE</label>
          <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder="e.g. Split Wolf Zip Hoodie — Olive" />
        </div>
        <div>
          <label className={labelCls}>BRAND / COLLECTION</label>
          <input className={inputCls} value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Optional" />
        </div>
        <div>
          <label className={labelCls}>CATEGORY</label>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} type="button" onClick={() => setCategory(c)}
                className={`font-display text-[10px] tracking-[0.3em] px-3 py-2 border transition-colors ${category === c ? "border-gold text-gold" : "border-border text-foreground/80 hover:border-gold"}`}>
                {categoryLabel(c).toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelCls}>PRICE (USD)</label>
          <input type="number" min="0" step="0.01" inputMode="decimal" className={inputCls} value={price} onChange={(e) => setPrice(e.target.value)} placeholder="85" />
        </div>
        <div>
          <label className={labelCls}>SIZES</label>
          <div className="flex flex-wrap gap-2">
            {SIZE_OPTIONS.map((s) => (
              <button key={s} type="button" onClick={() => toggleSize(s)}
                className={`font-display text-[10px] tracking-[0.3em] px-3 py-2 border transition-colors ${sizes.includes(s) ? "border-gold text-gold" : "border-border text-foreground/80 hover:border-gold"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelCls}>DESCRIPTION</label>
          <textarea rows={5} className={inputCls} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Condition, fit, fabric, story." />
        </div>
        {progress && <p className="text-xs text-gold">{progress}</p>}
        <div className="flex flex-wrap gap-3">
          <button type="submit" className={btnPrimary} disabled={busy || isDemoMode}>{editing ? "SAVE CHANGES" : "PUBLISH"}</button>
          <button type="button" className={btnGhost} disabled={busy || isDemoMode} onClick={(e) => onSubmit(e as unknown as FormEvent, true)}>SAVE DRAFT</button>
        </div>
      </aside>
    </form>
  );
}

export default function SellNew() {
  const { id } = useParams();
  return (
    <RequireAuth>
      <PageShell kicker="SELLER DASHBOARD" title={id ? "EDIT PIECE" : "POST A PIECE"} sub="Up to six photos. Real garment, real light.">
        <Editor />
      </PageShell>
    </RequireAuth>
  );
}
