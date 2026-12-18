# Turning on accounts for The Lone Den

Right now the site runs in **demo mode**: everything looks right, but sign-up and posting are switched off and a small gold banner says *"Accounts go live once the database is connected."* Follow these steps once (about 15 minutes) and accounts, seller pages and listings go live. It's free.

You'll be working in three browser tabs: **Supabase** (the database), **Netlify** (where the site lives), and this guide.

---

## Step 1 — Create the free database

1. Go to **https://supabase.com** and click **Start your project**.
2. Choose **Continue with GitHub** and sign in with the same GitHub account that owns the site.
3. Click **New project**.
   - **Name:** `the-lone-den`
   - **Database password:** click **Generate a password**, then copy it somewhere safe (you probably won't need it, but keep it).
   - **Region:** pick **West US** (closest to LA).
   - Plan: **Free**.
4. Click **Create new project** and wait 1–2 minutes until the dashboard finishes loading.

## Step 2 — Paste in the setup file

1. In the left sidebar, click **SQL Editor** (the icon that looks like `>_`).
2. Click **New query**.
3. Open the file **`supabase/schema.sql`** from the GitHub repo (github.com/DNAiLabs/the-lone-den → `supabase` folder → `schema.sql` → click the **copy** icon at the top right of the file).
4. Paste it into the big empty box in Supabase.
5. Click **Run** (bottom right). You should see **"Success. No rows returned."**

That one paste creates the tables for profiles and listings, the security rules (people can only edit their own stuff), the photo storage folder, and the automatic profile on sign-up.

## Step 3 — Copy your two keys

1. In Supabase, click the **gear icon (Project Settings)** at the bottom of the left sidebar, then **API** (sometimes called **Data API** / **API Keys**).
2. Copy these two values into a note:
   - **Project URL** — looks like `https://abcdxyz.supabase.co`
   - **anon public** key — a long string starting with `eyJ...` (it may be labeled "anon" or "publishable"). **Do not** use the one called `service_role` or "secret".

## Step 4 — Give the keys to Netlify

1. Go to **https://app.netlify.com**, open the Lone Den site.
2. Go to **Site configuration → Environment variables → Add a variable → Add a single variable**.
3. Add the first one:
   - **Key:** `VITE_SUPABASE_URL`
   - **Value:** your Project URL
4. Add the second one:
   - **Key:** `VITE_SUPABASE_ANON_KEY`
   - **Value:** your anon public key
5. Go to **Deploys → Trigger deploy → Deploy site**. Wait for it to say **Published** (1–2 minutes).

## Step 5 — Tell Supabase where the site lives

This makes the email links (confirm account, magic link, password reset) send people back to your site.

1. In Supabase, left sidebar → **Authentication** → **URL Configuration**.
2. **Site URL:** your live site address, e.g. `https://thelonedenn.netlify.app` (copy it from the top of your Netlify site page — or your own domain if you connected one).
3. Under **Redirect URLs**, click **Add URL** and add each of these (swap in your real address):
   - `https://YOUR-SITE.netlify.app/**`
   - `https://YOUR-CUSTOM-DOMAIN.com/**` (only if you have one)
   - `http://localhost:8080/**` (for local testing — optional)
4. Click **Save**.

## Step 6 — Test it

1. Open your site → **Sign in → Create an account**. Use a real email.
2. Check your inbox and click the confirmation link (Supabase sends it from `noreply@mail.app.supabase.io`; check spam).
3. You'll land on your **Profile** page. Add a photo, bio, Instagram — save.
4. Click **Sell** → post a piece with a few photos → **Publish**.
5. Go to **The Shop** → scroll to **Independent Sellers** — your piece is there.

The gold "demo mode" banner disappears once the keys are in.

---

## Step 7 — Make yourself the Den admin (for Den Goods)

Outside designers can only post clothing. Accessories and lifestyle goods (vinyl, record players…) can only be posted by a Lone Den admin.

1. Sign up on the site with your own email first (Step 6).
2. In Supabase, left sidebar → **Table Editor** → **profiles**.
3. Find your row, double-click the **is_admin** cell, set it to **true**, and click **Save**.
4. Sign out and back in on the site. When you post a piece you'll now also see **Accessories** and **Lifestyle**.

### Good to know
- **Free tier limits:** 50,000 monthly users, 500 MB database, 1 GB photo storage. Photos are shrunk to ~1600px before upload, so that's thousands of listings.
- **Free projects pause after 1 week with no visits.** If that happens, log into Supabase and click **Restore** — nothing is lost.
- **Built-in email** is limited to a few emails per hour, fine for launch. When sign-ups pick up, connect a free email service (Resend) under Authentication → Emails → SMTP Settings.
- **Optional:** to skip the confirm-your-email step, go to Authentication → Sign In / Providers → Email and turn off **Confirm email**.
- Never paste the `service_role` / secret key anywhere on the site.
