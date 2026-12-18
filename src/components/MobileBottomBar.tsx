import { NavLink } from "react-router-dom";
import { ShoppingBag, Tag, User } from "lucide-react";
import { useAuth } from "@/lib/auth";

/** Sticky bottom nav on phones: Shop / Sell / Account. */
export default function MobileBottomBar() {
  const { user } = useAuth();
  const items = [
    { to: "/shop", label: "SHOP", Icon: ShoppingBag },
    { to: "/sell", label: "SELL", Icon: Tag },
    { to: user ? "/account" : "/login", label: user ? "ACCOUNT" : "SIGN IN", Icon: User },
  ];
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-black/95 backdrop-blur border-t border-white/10" style={{ paddingBottom: "env(safe-area-inset-bottom)" }} aria-label="Primary">
      <div className="grid grid-cols-3">
        {items.map(({ to, label, Icon }) => (
          <NavLink key={label} to={to} className={({ isActive }) => `min-h-[60px] flex flex-col items-center justify-center gap-1 font-display text-[10px] tracking-[0.3em] transition-colors ${isActive ? "text-gold" : "text-white/75 active:text-gold"}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
