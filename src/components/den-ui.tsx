/* Small shared building blocks for the account / seller pages. */
import type { ReactNode } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import GhostHeader from "@/components/GhostHeader";
import SiteFooter from "@/components/SiteFooter";
import DemoBanner from "@/components/DemoBanner";
import { useAuth } from "@/lib/auth";
import { isDemoMode } from "@/lib/supabase";
import { formatPrice, type Listing } from "@/lib/listings";

export const inputCls =
  "w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold";
export const labelCls = "block font-display text-[10px] tracking-[0.5em] text-gold mb-3";
export const btnPrimary =
  "inline-flex items-center justify-center gap-2 bg-gold text-background font-display text-[11px] tracking-[0.4em] px-6 py-3 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity";
export const btnGhost =
  "inline-flex items-center justify-center gap-2 border border-border font-display text-[11px] tracking-[0.4em] px-5 py-3 text-foreground/85 hover:border-gold hover:text-gold transition-colors disabled:opacity-40";

export function PageShell({ kicker, title, sub, children, narrow }: { kicker: string; title: string; sub?: ReactNode; children: ReactNode; narrow?: boolean }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <GhostHeader />
      <section className="pt-32 pb-10 border-b border-border">
        <div className={`mx-auto ${narrow ? "max-w-xl" : "max-w-[1600px]"} px-6 lg:px-10`}>
          <p className="font-display text-[11px] tracking-[0.5em] text-gold mb-4">✦ {kicker}</p>
          <h1 className="font-display text-4xl md:text-6xl tracking-[0.04em] leading-none">{title}</h1>
          {sub && <p className="mt-4 max-w-xl text-sm text-muted-foreground">{sub}</p>}
        </div>
      </section>
      <section className={`mx-auto ${narrow ? "max-w-xl" : "max-w-[1600px]"} px-6 lg:px-10 py-12 space-y-8`}>
        <DemoBanner />
        {children}
      </section>
      <SiteFooter />
    </div>
  );
}

/** Sends signed-out visitors to /login. In demo mode the page is shown (read-only) so the UI can be previewed. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (isDemoMode) return <>{children}</>;
  if (loading) return <div className="min-h-screen bg-background" />;
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(loc.pathname)}`} replace />;
  return <>{children}</>;
}

export function ListingCard({ l, showStatus }: { l: Listing; showStatus?: boolean }) {
  return (
    <Link to={`/listing/${l.id}`} data-reveal className="lift group relative block bg-card overflow-hidden">
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        {l.images[0] ? (
          <img src={l.images[0]} alt={l.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center font-display text-[10px] tracking-[0.4em] text-muted-foreground">NO PHOTO</div>
        )}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="font-display text-[10px] tracking-[0.4em] text-foreground/90 bg-background/60 px-2 py-0.5">{l.category.toUpperCase()}</span>
          {(showStatus || l.status === "sold") && l.status !== "active" && (
            <span className="font-display text-[10px] tracking-[0.4em] text-gold bg-background/70 px-2 py-0.5">{l.status.toUpperCase()}</span>
          )}
        </div>
      </div>
      <div className="p-5 flex items-start justify-between gap-4 border-t border-border">
        <div className="min-w-0">
          <p className="font-display text-[10px] tracking-[0.4em] text-gold truncate">
            {l.brand || (l.seller ? `@${l.seller.username}` : "INDEPENDENT")}
          </p>
          <h3 className="font-display text-lg tracking-[0.06em] mt-1 truncate">{l.title}</h3>
        </div>
        <span className="font-display text-sm tracking-[0.1em] text-foreground shrink-0">{formatPrice(l.price_cents)}</span>
      </div>
    </Link>
  );
}

export function Avatar({ url, name, size = 40 }: { url?: string | null; name?: string | null; size?: number }) {
  return url ? (
    <img src={url} alt={name ?? "avatar"} style={{ width: size, height: size }} className="rounded-full object-cover border border-border" />
  ) : (
    <span style={{ width: size, height: size }} className="rounded-full border border-gold/60 text-gold font-display flex items-center justify-center text-sm">
      {(name ?? "?").charAt(0).toUpperCase()}
    </span>
  );
}
