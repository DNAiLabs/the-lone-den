import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** null when the env vars are missing → the site runs in demo mode. */
export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey, { auth: { persistSession: true, detectSessionInUrl: true } }) : null;

export const isDemoMode = !supabase;

/** Absolute URL for auth redirects that works with BrowserRouter and the HashRouter preview. */
export function appUrl(path: string) {
  const usesHash = window.location.hash.startsWith("#/");
  const base = window.location.origin + window.location.pathname.replace(/index\.html$/, "");
  return usesHash ? `${base}#${path}` : `${window.location.origin}${path}`;
}
