import { isDemoMode } from "@/lib/supabase";

export default function DemoBanner() {
  if (!isDemoMode) return null;
  return (
    <div className="border border-gold/40 bg-gold/5 px-4 py-3 text-center font-display text-[10px] tracking-[0.3em] text-gold">
      ACCOUNTS GO LIVE ONCE THE DATABASE IS CONNECTED
    </div>
  );
}
