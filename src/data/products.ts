// Real product photos for the launch drop. No prices / checkout yet — waitlist only.
const imgs = import.meta.glob("/src/assets/products/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const img = (slug: string) => {
  const hit = Object.entries(imgs).find(([k]) => k.endsWith(`/${slug}.webp`));
  return hit ? hit[1] : "";
};

export type BrandId = "wnt" | "sa";

export const brands: Record<BrandId, { name: string; tagline: string }> = {
  wnt: { name: "Wolf N Thorns", tagline: "Elevated clean streetwear. The calm wolf." },
  sa: { name: "Sofisticated Anarchy", tagline: "Loud. Raw. Hand-distressed. The wild wolf." },
};

export type Product = { slug: string; name: string; brand: BrandId; image: string };

const list: Array<[string, string, BrandId]> = [
  ["wnt-hoodie", "Gemini Crest Hoodie — Navy", "wnt"],
  ["wnt-jacket", "Thorn Crown Bomber — Sand", "wnt"],
  ["wnt-zip-hoodie", "Split Wolf Zip Hoodie — Olive", "wnt"],
  ["wnt-tee", "Split Wolf Heavy Tee — White", "wnt"],
  ["wnt-pocket-tee-v2", "Crest Pocket Tee — Cream", "wnt"],
  ["wnt-pocket-tee-2", "Crest Pocket Tee — Black", "wnt"],
  ["wnt-longsleeve", "Split Wolf Long Sleeve — Sand", "wnt"],
  ["wnt-blazer", "Two Wolves Tailored Blazer", "wnt"],
  ["wnt-robe", "Hooded Lounge Robe — Olive", "wnt"],
  ["wnt-sweatpants", "Crest Sweatpants — Earth", "wnt"],
  ["wnt-hat-full", "Gemini Crest Dad Hat — Heather", "wnt"],
  ["wnt-hat-crown", "Thorn Crown Cap — Sand", "wnt"],
  ["wnt-beanie-full", "Crest Cuff Beanie — Forest", "wnt"],
  ["wnt-beanie-crown", "Thorn Crown Beanie — Cream", "wnt"],
  ["wnt-socks", "Split Wolf Crew Socks", "wnt"],
  ["sa-hoodie", "Anarchy Hoodie — Black", "sa"],
  ["sa-jersey", "Anarchy #33 Jersey", "sa"],
  ["sa-moto-jacket", "Anarchy Leather Moto", "sa"],
  ["sa-zip-hoodie", "Distressed Anarchy Zip Hoodie", "sa"],
  ["sa-jacket", "Anarchy Track Jacket", "sa"],
  ["sa-tee", "Anarchy Heavy Tee", "sa"],
  ["sa-longsleeve", "Anarchy Long Sleeve", "sa"],
  ["sa-sweatpants", "Distressed Anarchy Sweats", "sa"],
  ["sa-hat", "Gold Wolf Snapback", "sa"],
  ["sa-beanie", "Anarchy Tag Beanie — Heather", "sa"],
  ["sa-socks", "Anarchy Tube Socks", "sa"],
];

export const products: Product[] = list.map(([slug, name, brand]) => ({ slug, name, brand, image: img(slug) }));
export const productImage = img;
