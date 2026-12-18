import { Link } from "react-router-dom";
import GhostHeader from "@/components/GhostHeader";
import SiteFooter from "@/components/SiteFooter";
import SellerSections from "@/components/SellerSections";
import { useAuth } from "@/lib/auth";
import { useMeta } from "@/lib/useMeta";

export default function SellHub() {
  const { user } = useAuth();
  useMeta("Sell on The Lone Den", "Independent designers: post your clothing on The Lone Den. 3% flat fee, no listing cuts.");
  return (
    <div className="min-h-screen bg-background text-foreground">
      <GhostHeader />
      <section className="pt-28 md:pt-32 pb-14 border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 lg:px-10" data-reveal>
          <p className="font-display text-[11px] tracking-[0.5em] text-gold mb-4">✦ FOR DESIGNERS</p>
          <h1 className="font-display text-5xl md:text-8xl tracking-[0.03em] leading-[0.9]">SELL ON THE DEN</h1>
          <p className="mt-5 max-w-xl text-sm md:text-base text-muted-foreground">Clothing from independent designers. Post your pieces free, keep your audience, pay 3% only when something sells.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/sell/new" className="min-h-[48px] inline-flex items-center gap-3 bg-gold text-black font-display text-xs tracking-[0.4em] px-8 hover:bg-[hsl(var(--cream))] transition-colors">POST A PIECE →</Link>
            {user ? (
              <Link to="/account/listings" className="min-h-[48px] inline-flex items-center border border-border font-display text-xs tracking-[0.4em] px-8 hover:border-gold hover:text-gold">MY LISTINGS</Link>
            ) : (
              <Link to="/signup?next=/sell/new" className="min-h-[48px] inline-flex items-center border border-border font-display text-xs tracking-[0.4em] px-8 hover:border-gold hover:text-gold">CREATE SELLER ACCOUNT</Link>
            )}
            <a href="#apply" className="min-h-[48px] inline-flex items-center font-display text-xs tracking-[0.4em] px-4 text-foreground/70 hover:text-gold">APPLY FOR A FEATURED DROP ↓</a>
          </div>
        </div>
      </section>
      <SellerSections />
      <SiteFooter />
    </div>
  );
}
