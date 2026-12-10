import "server-only";

import { redirect } from "next/navigation";

import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createUserClient } from "@/lib/supabase/server";

/** Returns the signed-in user and whether they're on the admin allowlist. */
export async function getAdminSession() {
  const supabase = await createUserClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, isAdmin: false } as const;

  const { data: isAdmin } = await supabase.rpc("is_admin");
  return { supabase, user, isAdmin: isAdmin === true } as const;
}

/** For admin pages and actions: redirects to the login page unless the visitor is an admin. */
export async function requireAdmin() {
  if (!isSupabaseConfigured()) redirect("/admin/login");
  const session = await getAdminSession();
  if (!session.user || !session.isAdmin) redirect("/admin/login");
  return session;
}
