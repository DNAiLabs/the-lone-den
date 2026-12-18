import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import GhostHeader from "@/components/GhostHeader";
import SiteFooter from "@/components/SiteFooter";
import DemoBanner from "@/components/DemoBanner";
import { Avatar, ListingCard, btnGhost } from "@/components/den-ui";
import { fetchProfileByUsername, instagramUrl, type Listing, type Profile } from "@/lib/listings";
import { isDemoMode } from "@/lib/supabase";

export default function SellerProfile() {
  const { username = "" } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(!isDemoMode);

  useEffect(() => {
    fetchProfileByUsername(username)
      .then((r) => { setProfile(r.profile); setListings(r.listings); })
      .finally(() => setLoading(false));
  }, [username]);

  const ig = instagramUrl(profile?.instagram);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <GhostHeader />
      <section className="mx-auto max-w-[1600px] px-6 lg:px-10 pt-28 pb-16 space-y-10">
        <DemoBanner />
        {loading ? (
          <p className="text-sm text-muted-foreground py-20">Loading…</p>
        ) : !profile ? (
          <div className="border border-border py-32 text-center">
            <p className="font-display tracking-[0.3em] text-muted-foreground">NO SELLER CALLED @{username.toUpperCase()}.</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 border-b border-border pb-10">
              <Avatar url={profile.avatar_url} name={profile.display_name || profile.username} size={96} />
              <div className="flex-1 min-w-0">
                <p className="font-display text-[11px] tracking-[0.5em] text-gold">✦ SELLER</p>
                <h1 className="font-display text-4xl md:text-6xl tracking-[0.04em] leading-none mt-2">{profile.display_name || profile.username}</h1>
                <p className="text-sm text-muted-foreground mt-2">@{profile.username}</p>
                {profile.bio && <p className="text-sm text-foreground/85 mt-4 max-w-xl whitespace-pre-line">{profile.bio}</p>}
              </div>
              <div className="flex gap-3">
                {ig && <a href={ig} target="_blank" rel="noreferrer" className={btnGhost}>INSTAGRAM</a>}
                {profile.contact_email && <a href={`mailto:${profile.contact_email}`} className={btnGhost}>EMAIL</a>}
              </div>
            </div>
            {listings.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border">
                {listings.map((l) => <ListingCard key={l.id} l={{ ...l, seller: profile }} />)}
              </div>
            ) : (
              <p className="font-display tracking-[0.3em] text-muted-foreground text-center py-20">NO PIECES LISTED YET.</p>
            )}
          </>
        )}
      </section>
      <SiteFooter />
    </div>
  );
}
