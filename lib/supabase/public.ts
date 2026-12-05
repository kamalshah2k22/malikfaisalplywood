import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseAnonKey, supabaseUrl } from "./config";

/**
 * Cookie-less, anonymous Supabase client for public content.
 * Safe inside `'use cache'` scopes because it never reads request data;
 * RLS limits it to published products/testimonials and inquiry inserts.
 */
export function createPublicClient() {
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
