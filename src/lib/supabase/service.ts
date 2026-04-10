import { createClient } from "@supabase/supabase-js";

/**
 * Service role: bypassar RLS. Använd endast i serverkod (synk, cron).
 * Sätts inte i webbläsaren.
 */
export function createServiceRoleClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
