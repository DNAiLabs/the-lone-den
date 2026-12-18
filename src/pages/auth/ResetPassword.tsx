import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { PageShell, inputCls, labelCls, btnPrimary } from "@/components/den-ui";
import { supabase, isDemoMode, appUrl } from "@/lib/supabase";

/** Step 1: request a reset email. Step 2 (arriving from the email link): choose a new password. */
export default function ResetPassword() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [recovery, setRecovery] = useState(false);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    if (window.location.href.includes("type=recovery")) setRecovery(true);
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const requestReset = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: appUrl("/reset-password") });
    setBusy(false);
    if (error) return toast.error(error.message);
    setSent(true);
  };

  const setNewPassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    if (password.length < 8) return toast.error("Password needs at least 8 characters.");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Password updated.");
    nav("/account", { replace: true });
  };

  return (
    <PageShell kicker="ACCOUNT" title={recovery ? "NEW PASSWORD" : "RESET PASSWORD"} narrow>
      {recovery ? (
        <form onSubmit={setNewPassword} className="space-y-6">
          <div>
            <label className={labelCls} htmlFor="pw">NEW PASSWORD</label>
            <input id="pw" type="password" minLength={8} required autoComplete="new-password" className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button className={btnPrimary} disabled={busy}>SAVE PASSWORD</button>
        </form>
      ) : sent ? (
        <p className="border border-border p-6 text-sm leading-relaxed">
          If an account exists for <span className="text-gold">{email}</span>, a reset link is on its way.
        </p>
      ) : (
        <form onSubmit={requestReset} className="space-y-6">
          <div>
            <label className={labelCls} htmlFor="email">EMAIL</label>
            <input id="email" type="email" required className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button className={btnPrimary} disabled={busy || isDemoMode}>SEND RESET LINK</button>
        </form>
      )}
    </PageShell>
  );
}
