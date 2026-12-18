import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { PageShell, RequireAuth, inputCls, labelCls, btnPrimary, btnGhost, Avatar } from "@/components/den-ui";
import { useAuth } from "@/lib/auth";
import { supabase, isDemoMode } from "@/lib/supabase";
import { uploadImage } from "@/lib/listings";

function AccountForm() {
  const { user, profile, refreshProfile } = useAuth();
  const [form, setForm] = useState({ username: "", display_name: "", bio: "", instagram: "", contact_email: "", avatar_url: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (profile)
      setForm({
        username: profile.username ?? "",
        display_name: profile.display_name ?? "",
        bio: profile.bio ?? "",
        instagram: profile.instagram ?? "",
        contact_email: profile.contact_email ?? "",
        avatar_url: profile.avatar_url ?? "",
      });
  }, [profile]);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onAvatar = async (file?: File) => {
    if (!file || !user) return;
    try {
      setBusy(true);
      const url = await uploadImage(user.id, file, 512);
      setForm((f) => ({ ...f, avatar_url: url }));
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const onSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase || !user) return;
    const username = form.username.toLowerCase().replace(/[^a-z0-9_]/g, "");
    if (username.length < 3) return toast.error("Username needs at least 3 letters or numbers.");
    setBusy(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        username,
        display_name: form.display_name || null,
        bio: form.bio || null,
        instagram: form.instagram.replace(/^@/, "") || null,
        contact_email: form.contact_email || null,
        avatar_url: form.avatar_url || null,
      })
      .eq("id", user.id);
    setBusy(false);
    if (error) return toast.error(error.code === "23505" ? "That username is taken." : error.message);
    await refreshProfile();
    toast.success("Profile saved.");
  };

  return (
    <form onSubmit={onSave} className="space-y-8 max-w-xl">
      <div className="flex items-center gap-5">
        <Avatar url={form.avatar_url} name={form.display_name || form.username} size={72} />
        <label className={`${btnGhost} cursor-pointer`}>
          <input type="file" accept="image/*" className="sr-only" disabled={isDemoMode} onChange={(e) => onAvatar(e.target.files?.[0])} />
          CHANGE PHOTO
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className={labelCls}>USERNAME</label>
          <input className={inputCls} value={form.username} onChange={set("username")} placeholder="lonewolf" />
        </div>
        <div>
          <label className={labelCls}>DISPLAY NAME</label>
          <input className={inputCls} value={form.display_name} onChange={set("display_name")} />
        </div>
      </div>
      <div>
        <label className={labelCls}>BIO</label>
        <textarea rows={4} className={inputCls} value={form.bio} onChange={set("bio")} placeholder="What you make, what you collect." />
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className={labelCls}>INSTAGRAM</label>
          <input className={inputCls} value={form.instagram} onChange={set("instagram")} placeholder="@handle" />
        </div>
        <div>
          <label className={labelCls}>CONTACT EMAIL (PUBLIC)</label>
          <input type="email" className={inputCls} value={form.contact_email} onChange={set("contact_email")} placeholder="Optional — buyers can email you" />
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <button className={btnPrimary} disabled={busy || isDemoMode}>SAVE PROFILE</button>
        <Link to="/account/listings" className={btnGhost}>MY LISTINGS</Link>
        {profile && <Link to={`/u/${profile.username}`} className={btnGhost}>VIEW MY PAGE</Link>}
      </div>
    </form>
  );
}

export default function Account() {
  return (
    <RequireAuth>
      <PageShell kicker="YOUR ACCOUNT" title="PROFILE" sub="This is what buyers see on your seller page.">
        <AccountForm />
      </PageShell>
    </RequireAuth>
  );
}
