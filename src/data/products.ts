// Real product photos for the launch drop. No prices / checkout yet — waitlist only.
const imgs = import.meta.glob("/src/assets/products/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const img = (slug: string) => {
  const hit = Object.entries(imgs).find(([k]) => k.endsWith(`/${slug}.webp`));
  return hit ? hit[1] : "";
};

export type BrandId = "wnt" | "sa";

export const brands: Record<BrandId, { name: string; tagline: string }> = {
  wnt: { name: "Wolf N Thorns", tagline: "Elevated clean streetwear. The calm wolf." },
  sa: { name: "Sofisticated Anarchy", tagline: "Loud. Raw. Vintage-dyed. The wild wolf." },
};

export type Product = {
  slug: string;
  name: string;
  brand: BrandId;
  image: string;
  /** Price in cents (edit in PRICES below). */
  priceCents: number;
  /** Anarchy Hand-Cut: 1-of-1, ripped and distressed by hand by the founder, numbered. */
  handCut?: boolean;
  /** Edition label shown as a badge, e.g. "1 of 1" (defaults to "1 of 1" for handCut). */
  edition?: string;
};

// ── Sample prices in whole dollars — edit freely. ──
const PRICES: Record<string, number> = {
  // Wolf N Thorns
  "wnt-tee": 45, "wnt-pocket-tee-v2": 40, "wnt-pocket-tee-2": 40, "wnt-longsleeve": 55,
  "wnt-hoodie": 85, "wnt-zip-hoodie": 90, "wnt-sweatpants": 75, "wnt-jacket": 120,
  "wnt-hat-full": 35, "wnt-hat-crown": 35, "wnt-beanie-full": 30, "wnt-beanie-crown": 30,
  "wnt-socks": 18, "wnt-robe": 160, "wnt-blazer": 180,
  // Sofisticated Anarchy core (= WNT equivalent + $10)
  "sa-tee": 55, "sa-longsleeve": 65, "sa-hoodie": 95, "sa-zip-hoodie": 100, "sa-sweatpants": 85,
  "sa-jacket": 130, "sa-hat": 45, "sa-beanie": 40, "sa-socks": 28,
  "sa-moto-jacket": 220, "sa-jersey": 75,
  // Anarchy Hand-Cut — 1 of 1
  "sa-tee-handcut": 95, "sa-hoodie-handcut": 165, "sa-sweatpants-handcut": 150, "sa-jacket-handcut": 240,
};

// [slug, name, brand, extras?] — add { handCut: true } as a 4th item for Anarchy Hand-Cut pieces.
const list: Array<[string, string, BrandId, Partial<Product>?]> = [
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
  ["sa-hoodie", "Anarchy Hoodie — Washed Black", "sa"],
  ["sa-jersey", "Anarchy #33 Jersey", "sa"],
  ["sa-moto-jacket", "Anarchy Leather Moto", "sa"],
  ["sa-zip-hoodie", "Washed Anarchy Zip Hoodie", "sa"],
  ["sa-jacket", "Anarchy Track Jacket — Washed", "sa"],
  ["sa-tee", "Anarchy Heavy Tee — Washed Black", "sa"],
  ["sa-longsleeve", "Anarchy Long Sleeve — Washed Black", "sa"],
  ["sa-sweatpants", "Washed Anarchy Sweats", "sa"],
  ["sa-hat", "Gold Wolf Snapback", "sa"],
  ["sa-beanie", "Anarchy Tag Beanie — Heather", "sa"],
  ["sa-socks", "Anarchy Tube Socks", "sa"],
  // Anarchy Hand-Cut — 1-of-1, ripped and distressed by hand by the founder
  ["sa-hoodie-handcut", "Anarchy Hand-Cut Hoodie", "sa", { handCut: true }],
  ["sa-tee-handcut", "Anarchy Hand-Cut Tee", "sa", { handCut: true }],
  ["sa-sweatpants-handcut", "Anarchy Hand-Cut Sweats", "sa", { handCut: true }],
  ["sa-jacket-handcut", "Anarchy Hand-Cut Denim Trucker — Washed Black", "sa", { handCut: true }],
];

export const products: Product[] = list.map(([slug, name, brand, extra]) => ({
  slug,
  name,
  brand,
  image: img(slug),
  priceCents: (PRICES[slug] ?? 0) * 100,
  ...extra,
  edition: extra?.edition ?? (extra?.handCut ? "1 of 1" : undefined),
}));

export const HAND_CUT_NAME = "Anarchy Hand-Cut";
export const oneOfOneCopy = {
  title: "EVERY PIECE IS ONE OF ONE",
  body: "Sofisticated Anarchy core pieces are printed on washed, faded vintage-dye blanks for a rugged, lived-in look, so every fade lands a little different. They ship direct.",
  handCut: "Anarchy Hand-Cut goes further: limited 1-of-1 pieces ripped and distressed by hand by the designer himself, founder Daniel. Each one is numbered and no two are alike. Hand-Cut pieces ship a few days later.",
};
export const productImage = img;
