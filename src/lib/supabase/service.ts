import "server-only";

import { createClient } from "@supabase/supabase-js";

import { supabaseUrl } from "./config";

/**
 * Service-role client. Bypasses RLS — used only to record poll votes on the server.
 * Never import this from a client component.
 */
export function createServiceClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !key) return null;
  return createClient(supabaseUrl, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
