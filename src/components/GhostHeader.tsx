import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { Avatar } from "@/components/den-ui";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { label: "THE SHOP", to: "/marketplace" },
  { label: "SELL", to: "/sell/new" },
];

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
  const { pathname } = useLocation();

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
          to="/app"
          className="font-display text-xl tracking-[0.32em] text-foreground hover:text-gold transition-colors"
          aria-label="THE LONE DEN — Home"
        >
          THE&nbsp;LONE&nbsp;DEN
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => {
            const active = pathname === item.to;
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={`font-display text-[11px] tracking-[0.4em] transition-colors relative ${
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
          <UserArea />
        </nav>

        <button
          className="md:hidden font-display text-[11px] tracking-[0.4em] text-foreground/85 hover:text-gold"
          onClick={() => {
            const el = document.getElementById("mobile-nav");
            el?.classList.toggle("hidden");
          }}
          aria-label="Open menu"
        >
          MENU
        </button>
      </div>

      <div id="mobile-nav" className="hidden md:hidden ghost-nav border-t border-border">
        <div className="px-6 py-6 flex flex-col gap-5">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className="font-display text-sm tracking-[0.4em] text-foreground hover:text-gold"
            >
              {item.label}
            </NavLink>
          ))}
          <UserArea mobile />
        </div>
      </div>
    </header>
  );
}