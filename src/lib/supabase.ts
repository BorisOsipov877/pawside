import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client, using the publishable key and therefore the
 * anon role. Everything this client is allowed to do is spelled out by the row
 * level security policies in supabase/migrations — it can insert a booking and
 * read published testimonials, and that is all.
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(url && key);
}

export function getSupabase() {
  if (!url || !key) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and " +
        "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY — see .env.example.",
    );
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
