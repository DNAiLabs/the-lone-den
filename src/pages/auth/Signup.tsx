import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { PageShell, inputCls, labelCls, btnPrimary } from "@/components/den-ui";
import { supabase, isDemoMode, appUrl } from "@/lib/supabase";

export default function Signup() {
  const [params] = useSearchParams();
  const next = params.get("next") || "/account";
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [busy, setBusy] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    const handle = username.toLowerCase().replace(/[^a-z0-9_]/g, "");
    if (handle.length < 3) return toast.error("Username needs at least 3 letters or numbers.");
    if (password.length < 8) return toast.error("Password needs at least 8 characters.");
    setBusy(true);
    const { data: taken } = await supabase.from("profiles").select("id").eq("username", handle).maybeSingle();
    if (taken) {
      setBusy(false);
      return toast.error("That username is taken.");
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username: handle, display_name: username }, emailRedirectTo: appUrl(next) },
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    if (data.session) {
      toast.success("You're in. Welcome to the Den.");
      nav(next, { replace: true });
    } else setCheckEmail(true);
  };

  return (
    <PageShell kicker="JOIN THE DEN" title="CREATE ACCOUNT" sub="Free. Sell your pieces, build your seller page." narrow>
      {checkEmail ? (
        <p className="border border-border p-6 text-sm leading-relaxed">
          Almost there. We sent a confirmation link to <span className="text-gold">{email}</span>. Click it to activate your account.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label className={labelCls} htmlFor="username">USERNAME</label>
            <input id="username" required className={inputCls} placeholder="lonewolf" value={username} onChange={(e) => setUsername(e.target.value)} />
            <p className="mt-2 text-xs text-muted-foreground">Your page: /u/{username.toLowerCase().replace(/[^a-z0-9_]/g, "") || "username"}</p>
          </div>
          <div>
            <label className={labelCls} htmlFor="email">EMAIL</label>
            <input id="email" type="email" required autoComplete="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="password">PASSWORD</label>
            <input id="password" type="password" required minLength={8} autoComplete="new-password" className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className={btnPrimary} disabled={busy || isDemoMode}>CREATE ACCOUNT</button>
          <p className="text-sm text-muted-foreground">
            Already have one? <Link to="/login" className="text-gold hover:underline">Sign in</Link>
          </p>
        </form>
      )}
    </PageShell>
  );
}
