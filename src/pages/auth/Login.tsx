import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { PageShell, inputCls, labelCls, btnPrimary, btnGhost } from "@/components/den-ui";
import { supabase, isDemoMode, appUrl } from "@/lib/supabase";

export default function Login() {
  const [params] = useSearchParams();
  const next = params.get("next") || "/account";
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [linkSent, setLinkSent] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back to the Den.");
    nav(next, { replace: true });
  };

  const sendMagicLink = async () => {
    if (!supabase) return;
    if (!email) return toast.error("Enter your email first.");
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: appUrl(next), shouldCreateUser: false } });
    setBusy(false);
    if (error) return toast.error(error.message);
    setLinkSent(true);
  };

  return (
    <PageShell kicker="WELCOME BACK" title="SIGN IN" narrow>
      {linkSent ? (
        <p className="border border-border p-6 text-sm leading-relaxed">
          Check <span className="text-gold">{email}</span> — we sent you a sign-in link. Open it on this device.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label className={labelCls} htmlFor="email">EMAIL</label>
            <input id="email" type="email" required autoComplete="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className={labelCls} htmlFor="password">PASSWORD</label>
              <Link to="/reset-password" className="font-display text-[10px] tracking-[0.3em] text-muted-foreground hover:text-gold mb-3">FORGOT?</Link>
            </div>
            <input id="password" type="password" required autoComplete="current-password" className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button type="submit" className={btnPrimary} disabled={busy || isDemoMode}>SIGN IN</button>
            <button type="button" className={btnGhost} disabled={busy || isDemoMode} onClick={sendMagicLink}>EMAIL ME A LINK</button>
          </div>
          <p className="text-sm text-muted-foreground">
            New here? <Link to={`/signup${next !== "/account" ? `?next=${encodeURIComponent(next)}` : ""}`} className="text-gold hover:underline">Create an account</Link>
          </p>
        </form>
      )}
    </PageShell>
  );
}
