import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";

// Free Supabase projects pause after about a week without database activity, and the
// site's pages are cached, so normal visits may not touch the database. Vercel Cron
// (see vercel.json) calls this once a day to keep the project awake.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  // On Vercel, set CRON_SECRET and Vercel Cron sends it as a bearer token.
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }
  if (!isSupabaseConfigured()) return Response.json({ ok: false, reason: "not-configured" }, { status: 503 });

  const { error } = await createPublicClient().from("posts").select("id").limit(1);
  if (error) return Response.json({ ok: false }, { status: 502 });
  return Response.json({ ok: true, at: new Date().toISOString() });
}
