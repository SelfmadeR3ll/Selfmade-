import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/lib/env";

/** Supabase client for Client Components (realtime, live updates). Acts as the signed-in user (RLS applies). */
export function createClient() {
  return createBrowserClient(env.supabaseUrl, env.supabaseKey);
}
