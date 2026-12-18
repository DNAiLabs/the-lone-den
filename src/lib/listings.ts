import { supabase } from "./supabase";

/** What outside sellers can post: clothing only. */
export const LISTING_CATEGORIES = ["hoodie", "tee", "pants", "jacket", "hat", "other"] as const;
/** Den Goods (accessories, vinyl, record players…) — posted by The Lone Den admins only. */
export const ADMIN_CATEGORIES = ["accessories", "lifestyle"] as const;
export type ListingCategory = (typeof LISTING_CATEGORIES)[number] | (typeof ADMIN_CATEGORIES)[number];
export type ListingStatus = "active" | "sold" | "draft";
export const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL", "3XL", "OS"];
export const BUCKET = "listing-images";
export const MAX_PHOTOS = 6;

export type Profile = {
  id: string;
  username: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  instagram: string | null;
  contact_email: string | null;
  is_admin?: boolean;
  created_at: string;
};

export type Listing = {
  id: string;
  seller_id: string;
  title: string;
  description: string | null;
  brand: string | null;
  category: ListingCategory;
  price_cents: number;
  sizes: string[];
  images: string[];
  status: ListingStatus;
  created_at: string;
  seller?: Profile | null;
};

const withSeller = "*, seller:profiles(*)";

export const formatPrice = (cents: number) =>
  `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;

const LABELS: Record<string, string> = { hoodie: "Hoodies", tee: "Tees", pants: "Pants", jacket: "Jackets", hat: "Hats", other: "Other apparel", accessories: "Accessories", lifestyle: "Lifestyle" };
export const categoryLabel = (c: string) => LABELS[c] ?? c;

export async function fetchActiveListings(category?: string | null): Promise<Listing[]> {
  if (!supabase) return [];
  let q = supabase.from("listings").select(withSeller).eq("status", "active").order("created_at", { ascending: false }).limit(200);
  if (category) q = q.eq("category", category);
  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as Listing[];
}

export async function fetchListing(id: string): Promise<Listing | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from("listings").select(withSeller).eq("id", id).maybeSingle();
  if (error) throw error;
  return data as Listing | null;
}

export async function fetchMyListings(uid: string): Promise<Listing[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from("listings").select("*").eq("seller_id", uid).order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Listing[];
}

export async function fetchProfileByUsername(username: string) {
  if (!supabase) return { profile: null, listings: [] as Listing[] };
  const { data: profile } = await supabase.from("profiles").select("*").eq("username", username.toLowerCase()).maybeSingle();
  if (!profile) return { profile: null, listings: [] as Listing[] };
  const { data } = await supabase
    .from("listings")
    .select("*")
    .eq("seller_id", profile.id)
    .in("status", ["active", "sold"])
    .order("created_at", { ascending: false });
  return { profile: profile as Profile, listings: (data ?? []) as Listing[] };
}

/** Resize to max 1600px on the long edge and re-encode as JPEG (~0.82). */
export async function compressImage(file: File, maxSide = 1600, quality = 0.82): Promise<Blob> {
  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = bitmapUrl;
    });
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * scale);
    const h = Math.round(img.naturalHeight * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(img, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", quality));
    return blob ?? file;
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

/** Uploads into listing-images/<uid>/... and returns the public URL. */
export async function uploadImage(uid: string, file: File, maxSide = 1600): Promise<string> {
  if (!supabase) throw new Error("Database not connected");
  const blob = await compressImage(file, maxSide);
  const path = `${uid}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: "image/jpeg", upsert: false });
  if (error) throw error;
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Best-effort removal of a stored file given its public URL. */
export async function removeImageByUrl(url: string) {
  if (!supabase) return;
  const marker = `/object/public/${BUCKET}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return;
  await supabase.storage.from(BUCKET).remove([decodeURIComponent(url.slice(idx + marker.length))]);
}

export const instagramUrl = (handle?: string | null) =>
  handle ? `https://instagram.com/${handle.replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/$/, "")}` : null;
