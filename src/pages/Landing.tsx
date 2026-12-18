import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import SiteFooter from "@/components/SiteFooter";
import { submitWaitlist } from "@/lib/submissions";
import { products, brands, brandHref, dantanaLinks } from "@/data/products";
import dtnWordmark from "@/assets/brand/dtn-dantana-wordmark.webp";
import dtnMoonWolf from "@/assets/brand/dtn-lwc-moon-wolf.webp";
import { useParallax, CountUp } from "@/lib/motion";

const PEEK = ["wnt-hoodie", "wnt-jacket", "sa-hoodie", "sa-jacket-handcut"];
const DTN_PEEK = ["dtn-pullover-hoodie", "dtn-gemini-bomber-jacket", "dtn-tee"];
const dtnPeek = DTN_PEEK.map((slug) => products.find((p) => p.slug === slug)!).filter(Boolean);
const peek = PEEK.map((slug) => products.find((p) => p.slug === slug)!).filter(Boolean);
const brandLine = {
  wnt: "Elevated, clean streetwear for the calm wolf. Every piece carries the Gemini split — two wolves, one gold and one midnight. Minimal hits, heavyweight fabric, built to last.",
  sa: "Loud, raw, red graffiti for the wild wolf. Printed on washed vintage-dye blanks for a lived-in look — and the Anarchy Hand-Cut line is ripped by hand by the founder himself. One of one.",
};
import wntLogo from "@/assets/brand/wnt-logo.webp";
import saLogo from "@/assets/brand/sa-logo.webp";
import wntHero from "@/assets/products/wnt-hoodie.webp";
import saHero from "@/assets/products/sa-hoodie.webp";

const waitlistSchema = z.object({
  email: z.string().trim().email({ message: "Enter a valid email address" }).max(255),
});

export default function Landing() {
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");


  const [busy, setBusy] = useState(false);
  const wntPar = useParallax<HTMLImageElement>(0.08);
  const saPar = useParallax<HTMLImageElement>(0.14);

  const onWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = waitlistSchema.safeParse({ email });
    if (!parsed.success) {
      toast({ title: "Check your email", description: parsed.error.issues[0].message });
      return;
    }
    setBusy(true);
    await submitWaitlist(parsed.data.email, interest);
    setBusy(false);
    setEmail("");
    setInterest("");
    toast({ title: "YOU'RE ON THE LIST", description: "Welcome to the Den. Watch your inbox for Vol. I." });
  };

  const field =
    "w-full bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 z-50 ghost-nav hairline">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-16 flex items-center justify-between">
          <Link to="/" className="font-display text-xl tracking-[0.32em] hover:text-gold transition-colors">
            THE&nbsp;LONE&nbsp;DEN
          </Link>
          <div className="flex items-center gap-5 md:gap-8">
            <Link
              to="/sell"
              className="hidden sm:inline-flex min-h-[44px] items-center font-display text-[11px] tracking-[0.4em] text-foreground/85 hover:text-gold transition-colors"
            >
              SELL GEAR
            </Link>
            <Link
              to="/shop"
              className="bg-gold text-primary-foreground font-display text-[11px] tracking-[0.3em] px-4 md:px-6 py-3 hover:bg-foreground transition-colors duration-500"
            >
              ENTER THE DEN
            </Link>
          </div>
        </div>
      </header>

      {/* HERO — two wolves, one den */}
      <section className="relative min-h-[100svh] pt-16 grid lg:grid-cols-2 overflow-hidden">
        {/* Calm wolf — Wolf N Thorns */}
        <div className="relative bg-[hsl(var(--cream))] text-black flex flex-col items-center justify-end px-6 pt-10 pb-10 lg:pb-16 min-h-[52svh]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(var(--sand)/0.55),transparent_65%)]" />
          <img src={wntLogo} alt="Wolf N Thorns" className="relative h-24 md:h-32 w-auto mb-4" />
          <img
            src={wntHero}
            ref={wntPar}
            alt="Wolf N Thorns Gemini Crest hoodie in navy"
            className="relative w-full max-w-[460px] aspect-square object-cover mix-blend-multiply"
          />
          <p className="relative mt-4 font-display text-[11px] tracking-[0.5em] text-olive">THE CALM WOLF — WOLF N THORNS</p>
        </div>

        {/* Wild wolf — Sofisticated Anarchy */}
        <div className="relative bg-black text-white flex flex-col items-center justify-end px-6 pt-10 pb-10 lg:pb-16 min-h-[52svh] grain">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(var(--blood)/0.28),transparent_60%)]" />
          <img src={saLogo} alt="Sofisticated Anarchy" className="relative h-24 md:h-32 w-auto mb-4" />
          <img
            src={saHero}
            ref={saPar}
            alt="Sofisticated Anarchy hoodie in black with red graffiti"
            className="relative w-full max-w-[460px] aspect-square object-cover"
          />
          <p className="relative mt-4 font-display text-[11px] tracking-[0.5em] text-blood">THE WILD WOLF — SOFISTICATED ANARCHY</p>
        </div>

        {/* Center panel */}
        <div className="lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2 z-10 flex justify-center px-4 py-10 lg:py-0 bg-[hsl(var(--heather)/0.15)] lg:bg-transparent">
          <div className="w-full max-w-xl bg-black/90 lg:bg-black/85 backdrop-blur-sm border border-white/10 text-white p-6 md:p-8 shadow-2xl">
            <p className="font-display text-[11px] tracking-[0.5em] text-gold mb-3">♊ GEMINI SEASON — DROP 001</p>
            <h1 className="font-display text-5xl md:text-7xl leading-[0.88] tracking-[0.02em]">
              TWO WOLVES.
              <br />
              <span className="text-[hsl(var(--cream))]">ONE </span>
              <span className="font-graffiti text-blood tracking-normal">Den.</span>
            </h1>
            <p className="mt-4 text-sm md:text-base text-white/75 leading-relaxed">
              Clean or chaos — you feed both. The Lone Den is the home of Wolf N Thorns and
              Sofisticated Anarchy, and the new marketplace for independent streetwear.
            </p>

            <form id="waitlist" onSubmit={onWaitlist} className="mt-6 flex flex-col sm:flex-row gap-3">
              <label htmlFor="waitlist-email" className="sr-only">
                Email address
              </label>
              <input
                id="waitlist-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={255}
                placeholder="you@domain.com"
                className={field}
              />
              <button
                type="submit"
                disabled={busy}
                className="bg-gold text-primary-foreground font-display text-xs tracking-[0.4em] px-8 py-4 hover:bg-[hsl(var(--cream))] transition-colors duration-500 disabled:opacity-60 whitespace-nowrap"
              >
                JOIN WAITLIST
              </button>
            </form>
            {interest && (
              <p className="mt-3 text-xs text-white/70">
                Waitlist for: <span className="text-gold">{interest}</span>{" "}
                <button type="button" onClick={() => setInterest("")} className="underline hover:text-white ml-1">
                  clear
                </button>
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 border border-white/30 font-display text-[11px] tracking-[0.4em] px-6 py-3 hover:border-gold hover:text-gold transition-colors duration-500"
              >
                ENTER THE DEN
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/sell"
                className="inline-flex items-center gap-3 border border-white/15 font-display text-[11px] tracking-[0.4em] px-6 py-3 text-white/70 hover:text-white hover:border-white/50 transition-colors duration-500"
              >
                SELL ON THE DEN
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="overflow-hidden border-y border-black bg-olive text-[hsl(var(--cream))] py-3" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 font-display text-sm tracking-[0.4em] whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-10">
              <span>WOLF N THORNS</span><span className="text-gold">✦</span>
              <span className="font-graffiti tracking-normal text-[hsl(var(--blood))]">Sofisticated Anarchy</span><span className="text-gold">✦</span>
              <span>TWO WOLVES ONE DEN</span><span className="text-gold">✦</span>
              <span>DROP 001 COMING SOON</span><span className="text-gold">✦</span>
              <span>3% FLAT SELLER FEES</span><span className="text-gold">✦</span>
              <span>INDEPENDENT STREETWEAR ONLY</span><span className="text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>


      {/* BRAND STORY */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-20 md:py-28 grid md:grid-cols-2 gap-px bg-border">
          <div className="bg-[hsl(var(--cream))] text-black p-8 md:p-12" data-reveal>
            <p className="font-display text-[11px] tracking-[0.5em] text-olive mb-4">THE CALM WOLF</p>
            <h2 className="font-display text-4xl md:text-5xl tracking-[0.03em] leading-[0.95] mb-5">WOLF N THORNS</h2>
            <p className="text-sm leading-relaxed text-black/75">{brandLine.wnt}</p>
          </div>
          <div className="bg-black text-white p-8 md:p-12 grain" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <p className="font-display text-[11px] tracking-[0.5em] text-blood mb-4">THE WILD WOLF</p>
            <h2 className="font-graffiti text-5xl md:text-6xl text-blood leading-[0.95] mb-5">Sofisticated Anarchy</h2>
            <p className="text-sm leading-relaxed text-white/75">{brandLine.sa}</p>
          </div>
        </div>
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 pb-16 grid grid-cols-3 gap-4 text-center" data-reveal>
          {[
            { n: 3, s: "", label: "COLLECTIONS, ONE DEN" },
            { n: products.length, s: "", label: "PIECES IN DROP 001" },
            { n: 3, s: "%", label: "FLAT SELLER FEE" },
          ].map((x) => (
            <div key={x.label} className="border border-border py-6 px-2">
              <p className="font-display text-4xl md:text-6xl text-gold"><CountUp to={x.n} suffix={x.s} /></p>
              <p className="mt-2 font-display text-[9px] md:text-[10px] tracking-[0.3em] text-muted-foreground">{x.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PEEK — 4 hero pieces, veiled */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10" data-reveal>
            <div>
              <p className="font-display text-[11px] tracking-[0.5em] text-gold mb-3">✦ A PEEK AT DROP 001</p>
              <h2 className="font-display text-4xl md:text-6xl tracking-[0.03em] leading-[0.95]">DROPPING SOON.</h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">Four pieces out of the full drop. The rest is inside the Den.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {peek.map((p, i) => (
              <Link key={p.slug} to={`/product/${p.slug}`} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
                className={`lift group relative block overflow-hidden border border-border ${p.brand === "sa" ? "bg-black" : "bg-[hsl(var(--cream))]"}`}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" width={1000} height={1250}
                    className="absolute inset-0 h-full w-full object-cover transition-all duration-700 blur-[3px] scale-105 group-hover:blur-0 group-hover:scale-110" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
                  <span className="absolute top-3 left-3 font-display text-[9px] tracking-[0.3em] px-2 py-1 bg-black/80 text-gold">DROPPING SOON</span>
                  <div className="absolute inset-x-3 bottom-3 text-white">
                    <p className={`font-display text-[9px] tracking-[0.3em] ${p.brand === "sa" ? "text-blood" : "text-gold"}`}>{brands[p.brand].name.toUpperCase()}</p>
                    <p className="font-display text-sm md:text-base tracking-[0.04em] leading-tight mt-1">{p.name}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DANTANA x LONE WOLF CHRONICLES PEEK */}
      <section className="border-t border-border bg-[#2a2b2e] text-[#f1f1f1] relative overflow-hidden">
        <div className="absolute inset-0 moon-glow pointer-events-none" />
        <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10 py-20 md:py-24 grid lg:grid-cols-[1fr_1.6fr] gap-10 items-center">
          <div data-reveal>
            <img src={dtnMoonWolf} alt="LWC moon wolf" className="h-28 w-auto mb-5" loading="lazy" />
            <p className="font-display text-[11px] tracking-[0.5em] text-[#c9ccd1] mb-3">☾ ALSO IN THE DEN · ARTIST MERCH</p>
            <img src={dtnWordmark} alt="DANTANA" className="h-12 md:h-16 w-auto" loading="lazy" />
            <p className="font-display text-xl md:text-2xl tracking-[0.2em] text-[#c9ccd1] mt-2">× LONE WOLF CHRONICLES</p>
            <p className="mt-4 text-sm text-white/70 max-w-md leading-relaxed">Merch from DanTana Prilly. Everyday hip-hop streetwear with wolf-and-moon art, plus the Gemini capsule: two sides, one wolf.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={brandHref("dtn")} className="min-h-[44px] inline-flex items-center px-6 bg-[#d5d8dc] text-black font-display text-[11px] tracking-[0.3em] hover:bg-white">SHOP DANTANA →</Link>
              {dantanaLinks.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="min-h-[44px] inline-flex items-center px-4 border border-white/25 font-display text-[10px] tracking-[0.3em] hover:border-white">{l.label.toUpperCase()}</a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-5">
            {dtnPeek.map((p, i) => (
              <Link key={p.slug} to={`/product/${p.slug}`} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }} className="lift group relative block overflow-hidden border border-white/10 bg-[#ecebe8]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-all duration-700 blur-[2px] scale-105 group-hover:blur-0 group-hover:scale-110" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
                  <p className="absolute inset-x-3 bottom-3 font-display text-xs md:text-sm tracking-[0.04em] leading-tight text-white">{p.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ENTER THE DEN */}
      <section className="border-t border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,hsl(var(--gold)/0.16),transparent_60%)]" />
        <div className="relative mx-auto max-w-[1000px] px-5 py-24 md:py-36 text-center" data-reveal>
          <p className="font-display text-[11px] tracking-[0.5em] text-gold mb-5">THE FULL STORE · ALL THREE COLLECTIONS · INDEPENDENT DESIGNERS</p>
          <Link to="/shop" className="group inline-flex items-center justify-center gap-4 bg-gold text-black font-display text-lg md:text-2xl tracking-[0.35em] px-10 md:px-16 py-6 md:py-8 hover:bg-[hsl(var(--cream))] transition-colors duration-500 shadow-[0_20px_60px_-20px_hsl(var(--gold)/0.6)]">
            ENTER THE DEN
            <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
          </Link>
          <p className="mt-6 text-sm text-muted-foreground">
            Got a brand? <Link to="/sell" className="text-gold hover:underline">Sell on the Den</Link>
          </p>
        </div>
      </section>


      <SiteFooter />
    </div>
  );
}
