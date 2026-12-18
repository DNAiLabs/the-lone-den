// House-brand catalog: Wolf N Thorns, Sofisticated Anarchy, and DANTANA x Lone Wolf Chronicles artist merch.
const imgs = import.meta.glob("/src/assets/products/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const img = (slug: string) => {
  const hit = Object.entries(imgs).find(([k]) => k.endsWith(`/${slug}.webp`));
  return hit ? hit[1] : "";
};
/** Extra photos for a product: any `<slug>-model.webp` / `<slug>-model-2.webp` in src/assets/products. */
const galleryFor = (slug: string) =>
  Object.entries(imgs)
    .filter(([k]) => new RegExp(`/${slug}-model(-\\d+)?\\.webp$`).test(k))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, v]) => v);

export type BrandId = "wnt" | "sa" | "dtn";

export const brands: Record<BrandId, { name: string; short: string; tagline: string; slug: string }> = {
  wnt: { name: "Wolf N Thorns", short: "WOLF N THORNS", tagline: "Elevated clean streetwear. The calm wolf.", slug: "wolf-n-thorns" },
  sa: { name: "Sofisticated Anarchy", short: "SOFISTICATED ANARCHY", tagline: "Loud. Raw. Vintage-dyed. The wild wolf.", slug: "sofisticated-anarchy" },
  dtn: { name: "DANTANA x Lone Wolf Chronicles", short: "DANTANA", tagline: "Artist merch from DanTana Prilly. Everyday hip-hop streetwear.", slug: "dantana" },
};
export const brandOrder: BrandId[] = ["wnt", "sa", "dtn"];
export const brandHref = (b: BrandId) => `/brand/${brands[b].slug}`;
export const brandFromSlug = (slug: string): BrandId | null =>
  (Object.keys(brands) as BrandId[]).find((b) => brands[b].slug === slug) ?? null;

export type ProductColor = { name: string; hex: string; image?: string };

export type Product = {
  slug: string;
  name: string;
  brand: BrandId;
  image: string;
  /** Price in cents (edit in PRICES below). */
  priceCents: number;
  /** Color options. The first one is the color in the product photo. */
  colors: ProductColor[];
  /** Anarchy Hand-Cut: 1-of-1, ripped and distressed by hand by the founder, numbered. */
  handCut?: boolean;
  /** Edition label shown as a badge, e.g. "1 of 1" (defaults to "1 of 1" for handCut). */
  edition?: string;
  /** Sub-collection, e.g. the DANTANA Gemini capsule. */
  capsule?: "gemini";
  /** Extra images after the product shot (on-model / lifestyle). Product shot stays `image`. */
  gallery?: string[];
};

// ── Colors ──
const HEX: Record<string, string> = {
  Cream: "#ECE4D3", "Heather Grey": "#A9A9A7", Black: "#141414", Olive: "#5B6140", Sand: "#C9B48E", Navy: "#1F2B4A",
  White: "#FAFAF8", "Washed Black": "#2C2B2A", "Washed Charcoal": "#4B4A48", "Faded Red": "#A3423D", Bone: "#E2D9C8",
  "Heather Charcoal": "#4E4F53", Forest: "#2F4A36", Earth: "#6D5944", "Black Leather": "#0E0E0E",
};
const PALETTE = {
  wntTops: ["Cream", "Heather Grey", "Black", "Olive", "Sand", "Navy"],
  wntBottoms: ["Heather Grey", "Black", "Olive", "Sand"],
  wntHead: ["Cream", "Heather Grey", "Black", "Sand"],
  sa: ["Washed Black", "Washed Charcoal", "Faded Red", "Bone"],
  saHead: ["Washed Black", "Washed Charcoal", "Bone"],
  dtn: ["Heather Grey", "Black", "White", "Olive", "Sand"],
  dtnHead: ["Heather Grey", "Black", "Sand", "Olive"],
  dtnSocks: ["White", "Black", "Heather Grey"],
};
type PaletteId = keyof typeof PALETTE;
const paletteFor = (slug: string, brand: BrandId): PaletteId => {
  const head = /hat|beanie|cap/.test(slug);
  const bottom = /sweatpants|socks/.test(slug);
  if (brand === "wnt") return head ? "wntHead" : bottom ? "wntBottoms" : "wntTops";
  if (brand === "sa") return head ? "saHead" : "sa";
  return head ? "dtnHead" : /socks/.test(slug) ? "dtnSocks" : "dtn";
};

// ── Sample prices in whole dollars — edit freely. ──
const PRICES: Record<string, number> = {
  // Wolf N Thorns (the base price ladder)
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
  // DANTANA x Lone Wolf Chronicles (same ladder as Wolf N Thorns)
  "dtn-pullover-hoodie": 85, "dtn-zip-hoodie": 90, "dtn-tee": 45, "dtn-long-sleeve-tee": 55, "dtn-sweatpants": 75,
  "dtn-bomber-jacket": 120, "dtn-dad-hat": 35, "dtn-beanie": 30, "dtn-crew-socks": 18,
  "dtn-gemini-hoodie-front-back": 85, "dtn-gemini-long-sleeve": 55, "dtn-gemini-split-wolf-tee": 45, "dtn-gemini-bomber-jacket": 120,
};

type Extra = Partial<Omit<Product, "colors">> & {
  /** Color shown in the photo (put first, carries the photo). */
  photo?: string;
  /** Override the palette entirely (e.g. single-color 1-of-1s). */
  only?: string[];
};

// [slug, name, brand, extras?]
const list: Array<[string, string, BrandId, Extra?]> = [
  ["wnt-hoodie", "Gemini Crest Hoodie", "wnt", { photo: "Navy" }],
  ["wnt-jacket", "Thorn Crown Bomber", "wnt", { photo: "Sand" }],
  ["wnt-zip-hoodie", "Split Wolf Zip Hoodie", "wnt", { photo: "Olive" }],
  ["wnt-tee", "Split Wolf Heavy Tee", "wnt", { photo: "White" }],
  ["wnt-pocket-tee-v2", "Crest Pocket Tee", "wnt", { photo: "Cream" }],
  ["wnt-pocket-tee-2", "Crest Pocket Tee II", "wnt", { photo: "Black" }],
  ["wnt-longsleeve", "Split Wolf Long Sleeve", "wnt", { photo: "Sand" }],
  ["wnt-blazer", "Two Wolves Tailored Blazer", "wnt", { only: ["Black", "Navy", "Sand", "Olive"] }],
  ["wnt-robe", "Hooded Lounge Robe", "wnt", { photo: "Olive" }],
  ["wnt-sweatpants", "Crest Sweatpants", "wnt", { photo: "Earth" }],
  ["wnt-hat-full", "Gemini Crest Dad Hat", "wnt", { photo: "Heather Grey" }],
  ["wnt-hat-crown", "Thorn Crown Cap", "wnt", { photo: "Sand" }],
  ["wnt-beanie-full", "Crest Cuff Beanie", "wnt", { photo: "Forest" }],
  ["wnt-beanie-crown", "Thorn Crown Beanie", "wnt", { photo: "Cream" }],
  ["wnt-socks", "Split Wolf Crew Socks", "wnt", { only: ["Cream", "Heather Grey", "Black"] }],
  ["sa-hoodie", "Anarchy Hoodie", "sa", { photo: "Washed Black" }],
  ["sa-jersey", "Anarchy #33 Jersey", "sa", { only: ["Black", "Faded Red", "Bone"] }],
  ["sa-moto-jacket", "Anarchy Leather Moto", "sa", { only: ["Black Leather"] }],
  ["sa-zip-hoodie", "Washed Anarchy Zip Hoodie", "sa", { photo: "Washed Black" }],
  ["sa-jacket", "Anarchy Track Jacket", "sa", { photo: "Washed Black" }],
  ["sa-tee", "Anarchy Heavy Tee", "sa", { photo: "Washed Black" }],
  ["sa-longsleeve", "Anarchy Long Sleeve", "sa", { photo: "Washed Black" }],
  ["sa-sweatpants", "Washed Anarchy Sweats", "sa", { photo: "Washed Black" }],
  ["sa-hat", "Gold Wolf Snapback", "sa", { only: ["Black", "Washed Charcoal", "Bone"] }],
  ["sa-beanie", "Anarchy Tag Beanie", "sa", { photo: "Heather Grey" }],
  ["sa-socks", "Anarchy Tube Socks", "sa", { only: ["Bone", "Washed Black", "Faded Red"] }],
  // Anarchy Hand-Cut — 1-of-1, ripped and distressed by hand by the founder (single color)
  ["sa-hoodie-handcut", "Anarchy Hand-Cut Hoodie", "sa", { handCut: true, only: ["Washed Black"] }],
  ["sa-tee-handcut", "Anarchy Hand-Cut Tee", "sa", { handCut: true, only: ["Washed Black"] }],
  ["sa-sweatpants-handcut", "Anarchy Hand-Cut Sweats", "sa", { handCut: true, only: ["Washed Black"] }],
  ["sa-jacket-handcut", "Anarchy Hand-Cut Denim Trucker", "sa", { handCut: true, only: ["Washed Black"] }],
  // DANTANA x Lone Wolf Chronicles — core line
  ["dtn-pullover-hoodie", "DANTANA Back-Print Hoodie", "dtn", { photo: "Heather Grey" }],
  ["dtn-zip-hoodie", "LWC Moon Wolf Zip Hoodie", "dtn", { photo: "Heather Charcoal" }],
  ["dtn-tee", "Lone Wolf Chronicles Tee", "dtn", { photo: "White" }],
  ["dtn-long-sleeve-tee", "DANTANA Sleeve Long Sleeve", "dtn", { photo: "Heather Charcoal" }],
  ["dtn-sweatpants", "LWC Moon Wolf Joggers", "dtn", { photo: "Olive" }],
  ["dtn-bomber-jacket", "Lone Wolf Chronicles Bomber", "dtn", { photo: "Black" }],
  ["dtn-dad-hat", "LWC Moon Wolf Dad Hat", "dtn", { photo: "Sand" }],
  ["dtn-beanie", "DANTANA Cuff Beanie", "dtn", { photo: "Heather Grey" }],
  ["dtn-crew-socks", "LWC Monogram Crew Socks", "dtn", { photo: "White" }],
  // DANTANA — Gemini capsule (two sides)
  ["dtn-gemini-hoodie-front-back", "Gemini Mirror Hoodie", "dtn", { capsule: "gemini", photo: "Black" }],
  ["dtn-gemini-long-sleeve", "Gemini Two-Sides Long Sleeve", "dtn", { capsule: "gemini", photo: "White" }],
  ["dtn-gemini-split-wolf-tee", "Gemini Split Wolf Tee", "dtn", { capsule: "gemini", photo: "Cream" }],
  ["dtn-gemini-bomber-jacket", "Gemini Split Wolf Bomber", "dtn", { capsule: "gemini", photo: "Olive" }],
];

function buildColors(slug: string, brand: BrandId, image: string, extra?: Extra): ProductColor[] {
  const names = extra?.only ?? PALETTE[paletteFor(slug, brand)];
  const ordered = extra?.photo ? [extra.photo, ...names.filter((n) => n !== extra.photo)] : names;
  const photo = extra?.photo ?? (extra?.only?.length === 1 ? extra.only[0] : undefined);
  return ordered.map((name) => {
    const variant = img(`${slug}--${name.toLowerCase().replace(/\s+/g, "-")}`);
    const pic = name === photo ? image : variant;
    return { name, hex: HEX[name] ?? "#888888", ...(pic ? { image: pic } : {}) };
  });
}

export const products: Product[] = list.map(([slug, name, brand, extra]) => {
  const image = img(slug);
  const { photo: _p, only: _o, ...rest } = extra ?? {};
  const gallery = extra?.gallery ?? galleryFor(slug);
  return {
    slug,
    name,
    brand,
    image,
    priceCents: (PRICES[slug] ?? 0) * 100,
    colors: buildColors(slug, brand, image, extra),
    ...rest,
    edition: extra?.edition ?? (extra?.handCut ? "1 of 1" : undefined),
    ...(gallery.length ? { gallery } : {}),
  };
});

export const productsByBrand = (b: BrandId) => products.filter((p) => p.brand === b);

export const HAND_CUT_NAME = "Anarchy Hand-Cut";
export const oneOfOneCopy = {
  title: "EVERY PIECE IS ONE OF ONE",
  body: "Sofisticated Anarchy core pieces are printed on washed, faded vintage-dye blanks for a rugged, lived-in look, so every fade lands a little different. They ship direct.",
  handCut: "Anarchy Hand-Cut goes further: limited 1-of-1 pieces ripped and distressed by hand by the designer himself, founder Daniel. Each one is numbered and no two are alike. Hand-Cut pieces ship a few days later.",
};

export const dantanaLinks = [
  { label: "SoundCloud", href: "https://soundcloud.com/dantanaprilly" },
  { label: "YouTube", href: "https://www.youtube.com/@DanTanaPrillyOfficial" },
  { label: "Instagram", href: "https://instagram.com/dantanaprilly" },
];
export const dantanaStory =
  "DanTana Prilly is a hip-hop artist out of the San Fernando Valley, and Lone Wolf Chronicles is his story told in verses: moving alone, staying sharp, howling at the moon anyway. This is his merch: everyday streetwear in heather grey, white, olive and sand, with wolf-and-moon art and the DANTANA wordmark. The Gemini capsule is the other side of him: two faces, one wolf.";
export const productImage = img;
