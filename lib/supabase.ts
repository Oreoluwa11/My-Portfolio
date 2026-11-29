import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client for the contact form.
 * Uses the anon (public) key; Row Level Security limits it to inserting
 * contact messages, so it can't read or change anything.
 */
export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_ANON_KEY environment variables");
  }

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
