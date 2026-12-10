import { createBrowserClient } from "@supabase/ssr";

import { supabaseAnonKey, supabaseUrl } from "./config";

/** Browser client for the admin editor (image uploads use the signed-in session). */
export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
