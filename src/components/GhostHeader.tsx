import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { useCart } from "@/lib/cart";
import { ShoppingBag } from "lucide-react";
import { Avatar } from "@/components/den-ui";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { label: "SHOP", to: "/shop" },
  { label: "WOLF N THORNS", to: "/brand/wolf-n-thorns" },
  { label: "SOFISTICATED ANARCHY", to: "/brand/sofisticated-anarchy" },
  { label: "DANTANA", to: "/brand/dantana" },
  { label: "DESIGNERS", to: "/marketplace" },
  { label: "SELL", to: "/sell" },
];

function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`} className="relative h-11 w-11 flex items-center justify-center text-foreground/85 hover:text-gold transition-colors">
      <ShoppingBag className="h-5 w-5" />
      {count > 0 && (
        <span key={count} className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gold text-black text-[10px] font-bold flex items-center justify-center animate-in zoom-in-50 duration-300">{count}</span>
      )}
    </button>
  );
}

function UserArea({ mobile }: { mobile?: boolean }) {
  const { user, profile, signOut } = useAuth();
  const nav = useNavigate();
  const linkCls = mobile
    ? "font-display text-sm tracking-[0.4em] text-foreground hover:text-gold"
    : "font-display text-[11px] tracking-[0.4em] text-foreground/85 hover:text-gold transition-colors";
  if (!user) return <Link to="/login" className={linkCls}>SIGN IN</Link>;
  const name = profile?.display_name || profile?.username || user.email || "Account";
  const logout = async () => { await signOut(); nav("/marketplace"); };
  if (mobile)
    return (
      <>
        <Link to="/account" className={linkCls}>ACCOUNT</Link>
        <Link to="/account/listings" className={linkCls}>MY LISTINGS</Link>
        <button onClick={logout} className={`${linkCls} text-left`}>SIGN OUT</button>
      </>
    );
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-gold" aria-label="Account menu">
        <Avatar url={profile?.avatar_url} name={name} size={32} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="truncate">{profile ? `@${profile.username}` : name}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => nav("/account")}>Profile</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => nav("/account/listings")}>My listings</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => nav("/sell/new")}>Post a piece</DropdownMenuItem>
        {profile && <DropdownMenuItem onSelect={() => nav(`/u/${profile.username}`)}>My seller page</DropdownMenuItem>}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={logout}>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function GhostHeader() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname, search } = useLocation();
  const here = pathname + search;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "ghost-nav hairline" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="font-display text-lg md:text-xl tracking-[0.32em] text-foreground hover:text-gold transition-colors"
          aria-label="THE LONE DEN — Home"
        >
          THE&nbsp;LONE&nbsp;DEN
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navItems.map((item) => {
            const active = here === item.to || (item.to === "/sell" && pathname.startsWith("/sell"));
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={`font-display text-[10px] xl:text-[11px] tracking-[0.3em] transition-colors relative py-3 ${
                  active ? "text-gold" : "text-foreground/85 hover:text-gold"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-2 left-0 h-px bg-gold transition-all duration-500 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </NavLink>
            );
          })}
          <span className="font-display text-[10px] xl:text-[11px] tracking-[0.3em] text-foreground/40 cursor-default" title="Vinyl, record players and lifestyle goods from The Lone Den">
            DEN GOODS <span className="text-[8px] tracking-[0.3em] text-gold align-top">SOON</span>
          </span>
          <UserArea />
          <CartButton />
        </nav>

        <div className="lg:hidden flex items-center gap-1">
        <CartButton />
        <button
          className="lg:hidden min-h-[44px] min-w-[44px] font-display text-[11px] tracking-[0.4em] text-foreground/85 hover:text-gold"
          onClick={() => {
            const el = document.getElementById("mobile-nav");
            el?.classList.toggle("hidden");
          }}
          aria-label="Open menu"
        >
          MENU
        </button>
        </div>
      </div>

      <div id="mobile-nav" className="hidden lg:hidden bg-background/95 backdrop-blur border-t border-border">
        <div className="px-6 py-6 flex flex-col gap-5">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              onClick={() => document.getElementById("mobile-nav")?.classList.add("hidden")}
              className="font-display text-sm tracking-[0.4em] text-foreground hover:text-gold py-2"
            >
              {item.label}
            </NavLink>
          ))}
          <span className="font-display text-sm tracking-[0.4em] text-foreground/40">DEN GOODS — COMING SOON</span>
          <UserArea mobile />
        </div>
      </div>
    </header>
  );
}