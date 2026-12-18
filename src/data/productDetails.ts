// Story, specs, care and approximate size charts for the house-brand drop.
// Measurements are standard heavyweight streetwear blank specs — approximate until final samples are measured.
import { brands, products, type BrandId, type Product } from "./products";

export type Kind = "tee" | "longsleeve" | "hoodie" | "jacket" | "pants" | "hat" | "beanie" | "socks";
export type SizeChart = { note: string; columns: string[]; rows: string[][] };

export const brandStory: Record<BrandId, string> = {
  wnt: "Wolf N Thorns is the calm wolf: elevated, clean streetwear built on quiet confidence. Every piece carries the Gemini split — two wolves, one gold and one midnight, the duality everybody walks around with. Minimal hits, heavyweight fabric, made to be worn for years.",
  sa: "Sofisticated Anarchy is the wild wolf: loud, raw and covered in red graffiti. Core pieces are printed on washed, faded vintage-dye blanks for a rugged, lived-in look, so no two fades are quite the same.",
};

const handCutStory =
  "This is an Anarchy Hand-Cut piece: ripped and distressed by hand by the designer himself, founder Daniel, then numbered. It's a true 1 of 1, and no two are alike. Hand-Cut pieces ship a few days after you order.";

type Spec = { kind: Kind; fabric: string; fit: string; print: string };

const specs: Record<string, Spec> = {
  "wnt-hoodie": { kind: "hoodie", fabric: "14 oz (~475 GSM) heavyweight cotton fleece, brushed interior", fit: "Oversized, dropped shoulder, double-lined hood", print: "Embroidered Gemini crest" },
  "wnt-jacket": { kind: "jacket", fabric: "Cotton twill shell, quilted lining, rib cuffs and hem", fit: "Boxy, slightly cropped bomber", print: "Embroidered thorn crown" },
  "wnt-zip-hoodie": { kind: "hoodie", fabric: "14 oz heavyweight cotton fleece, metal zip", fit: "Oversized, dropped shoulder", print: "DTG split-wolf back print + embroidered chest hit" },
  "wnt-tee": { kind: "tee", fabric: "6.5 oz (~240 GSM) heavyweight combed cotton jersey", fit: "Boxy, dropped shoulder, thick rib collar", print: "DTG split-wolf print" },
  "wnt-pocket-tee-v2": { kind: "tee", fabric: "6.5 oz heavyweight combed cotton jersey", fit: "Boxy, dropped shoulder, chest pocket", print: "Embroidered crest on pocket" },
  "wnt-pocket-tee-2": { kind: "tee", fabric: "6.5 oz heavyweight combed cotton jersey", fit: "Boxy, dropped shoulder, chest pocket", print: "Embroidered crest on pocket" },
  "wnt-longsleeve": { kind: "longsleeve", fabric: "6.5 oz heavyweight combed cotton jersey", fit: "Relaxed, rib cuffs", print: "DTG split-wolf print, sleeve hit" },
  "wnt-blazer": { kind: "jacket", fabric: "Wool-blend suiting, satin lining", fit: "Tailored but relaxed through the body", print: "Embroidered two-wolves lining patch" },
  "wnt-robe": { kind: "jacket", fabric: "Heavyweight cotton terry", fit: "Relaxed, hooded, tie waist", print: "Embroidered crest" },
  "wnt-sweatpants": { kind: "pants", fabric: "14 oz heavyweight cotton fleece", fit: "Relaxed straight leg, elastic waist with drawcord, open or cuffed hem", print: "Embroidered crest at thigh" },
  "wnt-hat-full": { kind: "hat", fabric: "Washed cotton twill, unstructured 6-panel", fit: "Adjustable strap back", print: "3D-embroidered Gemini crest" },
  "wnt-hat-crown": { kind: "hat", fabric: "Cotton twill, structured 6-panel", fit: "Adjustable snap back", print: "Embroidered thorn crown" },
  "wnt-beanie-full": { kind: "beanie", fabric: "Acrylic rib knit, double-layer cuff", fit: "Cuffed, stretch fit", print: "Embroidered crest patch" },
  "wnt-beanie-crown": { kind: "beanie", fabric: "Acrylic rib knit, double-layer cuff", fit: "Cuffed, stretch fit", print: "Embroidered thorn crown" },
  "wnt-socks": { kind: "socks", fabric: "Combed cotton blend, cushioned sole", fit: "Crew height, arch support", print: "Knit-in split-wolf jacquard" },
  "sa-hoodie": { kind: "hoodie", fabric: "14 oz heavyweight cotton fleece", fit: "Oversized, dropped shoulder", print: "DTF red graffiti print on a washed vintage-dye blank" },
  "sa-jersey": { kind: "tee", fabric: "Polyester mesh jersey", fit: "Oversized, boxy", print: "Full sublimation, #33 numbering" },
  "sa-moto-jacket": { kind: "jacket", fabric: "Leather moto shell, quilted lining, asymmetric zip", fit: "Regular, slightly cropped", print: "Hand-painted red graffiti" },
  "sa-zip-hoodie": { kind: "hoodie", fabric: "14 oz heavyweight cotton fleece, metal zip", fit: "Oversized, dropped shoulder", print: "DTF graffiti print on a washed vintage-dye blank" },
  "sa-jacket": { kind: "jacket", fabric: "Poly-tricot track shell", fit: "Relaxed, rib cuffs and hem", print: "DTF graffiti print on a faded vintage-dye shell" },
  "sa-tee": { kind: "tee", fabric: "6.5 oz heavyweight combed cotton jersey", fit: "Boxy, dropped shoulder", print: "DTG red graffiti print on a washed vintage-dye blank" },
  "sa-longsleeve": { kind: "longsleeve", fabric: "6.5 oz heavyweight combed cotton jersey", fit: "Relaxed, rib cuffs", print: "DTG graffiti print on a washed vintage-dye blank" },
  "sa-sweatpants": { kind: "pants", fabric: "14 oz heavyweight cotton fleece", fit: "Relaxed straight leg, elastic waist with drawcord", print: "DTF graffiti print on a washed vintage-dye blank" },
  "sa-hat": { kind: "hat", fabric: "Cotton twill, structured 6-panel, flat brim", fit: "Adjustable snapback", print: "3D-embroidered gold wolf" },
  "sa-beanie": { kind: "beanie", fabric: "Acrylic rib knit, double-layer cuff", fit: "Cuffed, stretch fit", print: "Graffiti tag woven label, faded vintage-dye knit" },
  "sa-hoodie-handcut": { kind: "hoodie", fabric: "14 oz heavyweight cotton fleece, washed vintage-dye black", fit: "Oversized, dropped shoulder", print: "Graffiti print; cut, ripped and bleach-splattered by hand" },
  "sa-tee-handcut": { kind: "tee", fabric: "6.5 oz heavyweight cotton jersey, washed vintage-dye black", fit: "Boxy, dropped shoulder", print: "Graffiti print; cut and ripped by hand" },
  "sa-sweatpants-handcut": { kind: "pants", fabric: "14 oz heavyweight cotton fleece, washed vintage-dye black", fit: "Relaxed straight leg, elastic waist with drawcord", print: "Graffiti print; knees and hem ripped by hand" },
  "sa-jacket-handcut": { kind: "jacket", fabric: "Rigid cotton denim, washed black, metal shank buttons", fit: "Classic trucker, slightly boxy", print: "Back print + hand-painted graffiti; ripped, bleached and frayed by hand, numbered 1 of 1 patch" },
  "sa-socks": { kind: "socks", fabric: "Combed cotton blend, cushioned sole", fit: "Tube height", print: "Knit-in graffiti jacquard" },
};

const pieceLine: Record<Kind, Record<BrandId, string>> = {
  tee: { wnt: "A clean heavyweight tee that holds its shape — the calm wolf at its most everyday.", sa: "A heavyweight tee on a washed, faded blank — rugged before you ever wear it." },
  longsleeve: { wnt: "The layering piece: quiet, heavy, and built to drape.", sa: "Long sleeves, loud graffiti, faded vintage dye." },
  hoodie: { wnt: "The heavyweight hoodie that anchors the collection — soft inside, structured outside.", sa: "Thick fleece, red graffiti, and a faded vintage wash that looks lived-in from day one." },
  jacket: { wnt: "Outerwear with restraint: one clean detail, nothing extra.", sa: "Outerwear for the wild wolf — worn-in on day one." },
  pants: { wnt: "Heavy fleece sweats cut clean enough to wear out of the house.", sa: "Heavy fleece sweats with a washed, faded vintage dye." },
  hat: { wnt: "A crest you can wear every day.", sa: "The gold wolf, loud and front-and-center." },
  beanie: { wnt: "A cuffed rib beanie with a quiet crest.", sa: "A cuffed beanie with a tag that looks like it was thrown up on a wall." },
  socks: { wnt: "The split wolf, knit right in.", sa: "Graffiti from the ankle up." },
};

const care: Record<Kind, string[]> = {
  tee: ["Machine wash cold, inside out", "Tumble dry low or hang dry", "Do not iron directly on print", "Expect up to ~3% shrink on first wash"],
  longsleeve: ["Machine wash cold, inside out", "Tumble dry low or hang dry", "Do not iron directly on print"],
  hoodie: ["Machine wash cold, inside out, with like colors", "Hang dry or tumble dry low", "Do not bleach or iron on print"],
  jacket: ["Spot clean or professional clean", "Hang to store; do not tumble dry"],
  pants: ["Machine wash cold, inside out", "Hang dry or tumble dry low", "Do not bleach"],
  hat: ["Spot clean with mild soap and cold water", "Air dry; do not machine wash"],
  beanie: ["Hand wash cold", "Lay flat to dry"],
  socks: ["Machine wash cold", "Tumble dry low"],
};
const distressCare = "Hand-cut and distressed areas may keep fraying slightly over time — that's the point. Wash inside out to control it.";

const TOPS = ["S", "M", "L", "XL", "2XL", "3XL"];
const charts: Record<Kind, SizeChart> = {
  tee: { note: "Boxy heavyweight tee. Chest measured flat, armpit to armpit.", columns: ["Size", "Chest width (in)", "Body length (in)"],
    rows: TOPS.map((s, i) => [s, String(21 + i * 1.5), String(27 + i)]) },
  longsleeve: { note: "Relaxed heavyweight long sleeve. Chest measured flat.", columns: ["Size", "Chest width (in)", "Body length (in)"],
    rows: TOPS.map((s, i) => [s, String(20.5 + i * 1.5), String(28 + i)]) },
  hoodie: { note: "Oversized heavyweight fleece. Chest measured flat.", columns: ["Size", "Chest width (in)", "Body length (in)"],
    rows: TOPS.map((s, i) => [s, String(22 + i * 1.5), String(27 + i)]) },
  jacket: { note: "Outerwear. Chest measured flat with the jacket closed.", columns: ["Size", "Chest width (in)", "Body length (in)"],
    rows: TOPS.map((s, i) => [s, String(22 + i * 1.5), String(26 + i)]) },
  pants: { note: "Elastic waist (relaxed → stretched). Inseam from crotch to hem.", columns: ["Size", "Waist (in)", "Inseam (in)"],
    rows: [["S", "28–30", "29.5"], ["M", "30–32", "30"], ["L", "32–34", "30.5"], ["XL", "34–37", "31"], ["2XL", "37–40", "31"], ["3XL", "40–43", "31.5"]] },
  hat: { note: "Adjustable closure.", columns: ["Size", "Fits head (in)"], rows: [["One size", "21.5–24"]] },
  beanie: { note: "Stretch rib knit.", columns: ["Size", "Fits head (in)"], rows: [["One size", "21–24"]] },
  socks: { note: "US shoe sizes.", columns: ["Size", "Men's US", "Women's US"], rows: [["S", "4–7", "5–8"], ["M", "8–10", "9–11"], ["L", "11–13", "12–14"]] },
};

export type ProductDetail = Product & {
  brandName: string;
  kind: Kind;
  story: string;
  details: { label: string; value: string }[];
  care: string[];
  chart: SizeChart;
  sizes: string[];
};

export function getProductDetail(slug: string): ProductDetail | null {
  const p = products.find((x) => x.slug === slug);
  if (!p) return null;
  const spec = specs[slug] ?? { kind: "tee", fabric: "Heavyweight cotton", fit: "Relaxed", print: "Printed" };
  const chart = charts[spec.kind];
  const distressed = !!p.handCut;
  return {
    ...p,
    brandName: brands[p.brand].name,
    kind: spec.kind,
    story: `${pieceLine[spec.kind][p.brand]} ${brandStory[p.brand]}${p.handCut ? ` ${handCutStory}` : ""}`,
    details: [
      { label: "Fabric", value: spec.fabric },
      { label: "Fit", value: spec.fit },
      { label: "Print / finish", value: p.handCut && !/by hand/.test(spec.print) ? `${spec.print}; ripped and distressed by hand` : spec.print },
      ...(p.edition ? [{ label: "Edition", value: p.edition }] : []),
      ...(p.brand === "sa" ? [{ label: "Ships", value: p.handCut ? "A few days after ordering (made by hand)" : "Direct" }] : []),
    ],
    care: distressed ? [...care[spec.kind], distressCare] : care[spec.kind],
    chart,
    sizes: chart.rows.map((r) => r[0]),
  };
}

export const moreFromBrand = (slug: string, brand: BrandId, n = 4) =>
  products.filter((p) => p.brand === brand && p.slug !== slug).slice(0, n);
