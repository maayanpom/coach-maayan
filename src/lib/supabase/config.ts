/**
 * Supabase connection settings. When they're missing, the community feed shows
 * a "coming soon" state and /admin explains what to configure — the rest of the
 * site keeps working.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const POST_IMAGES_BUCKET = "post-images";

export function isSupabaseConfigured() {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

/** Public URL of an image stored in the post-images bucket. */
export function getPostImageUrl(path: string) {
  return `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${POST_IMAGES_BUCKET}/${path}`;
}
