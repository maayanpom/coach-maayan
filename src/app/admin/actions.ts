"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/admin";
import { isSupabaseConfigured, POST_IMAGES_BUCKET } from "@/lib/supabase/config";
import { createUserClient } from "@/lib/supabase/server";

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

/** `email` is echoed back so the field keeps its value (React resets action forms after submit). */
export type SignInState = { error: string; email: string } | null;

export async function signIn(_prev: SignInState, formData: FormData): Promise<SignInState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!isSupabaseConfigured()) return { error: "אזור הניהול עוד לא מחובר.", email };
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "צריך למלא אימייל וסיסמה.", email };

  const supabase = await createUserClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "האימייל או הסיסמה לא נכונים.", email };

  // Use the same client: it holds the new session in memory, while the request's cookies don't yet.
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (isAdmin !== true) {
    await supabase.auth.signOut();
    return { error: "למשתמש הזה אין הרשאת ניהול.", email };
  }
  redirect("/admin");
}

export async function signOut() {
  if (isSupabaseConfigured()) {
    const supabase = await createUserClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

export type PostInput = {
  id?: string;
  title: string;
  body: string;
  imagePath: string | null;
  imageAlt: string;
  imageWidth: number | null;
  imageHeight: number | null;
  publishedAt: string;
  status: "draft" | "published";
  poll: {
    question: string;
    closesAt: string | null;
    options: { id?: string; label: string }[];
  } | null;
};

export type SaveResult = { ok: true; id: string } | { ok: false; error: string };

function validate(input: PostInput): string | null {
  if (!input.body.trim() && !input.imagePath && !input.title.trim()) return "פוסט צריך לכלול לפחות טקסט, כותרת או תמונה.";
  if (input.title.length > 200) return "הכותרת ארוכה מדי (עד 200 תווים).";
  if (input.body.length > 10000) return "הטקסט ארוך מדי (עד 10,000 תווים).";
  if (input.imagePath && !input.imageAlt.trim()) return "צריך לכתוב תיאור קצר לתמונה, בשביל נגישות.";
  if (Number.isNaN(Date.parse(input.publishedAt))) return "תאריך הפרסום לא תקין.";
  if (input.status !== "draft" && input.status !== "published") return "סטטוס לא תקין.";
  if (input.poll) {
    if (!input.poll.question.trim()) return "צריך לכתוב שאלה לסקר.";
    const labels = input.poll.options.map((option) => option.label.trim()).filter(Boolean);
    if (labels.length < 2) return "לסקר צריכות להיות לפחות שתי תשובות.";
    if (labels.length > 6) return "אפשר עד 6 תשובות בסקר.";
    if (input.poll.closesAt && Number.isNaN(Date.parse(input.poll.closesAt))) return "תאריך סגירת הסקר לא תקין.";
  }
  return null;
}

function revalidateFeed() {
  revalidatePath("/community");
  revalidatePath("/");
}

export async function savePost(input: PostInput): Promise<SaveResult> {
  const { supabase } = await requireAdmin();
  const problem = validate(input);
  if (problem) return { ok: false, error: problem };

  const row = {
    title: input.title.trim() || null,
    body: input.body.trim(),
    image_path: input.imagePath,
    image_alt: input.imagePath ? input.imageAlt.trim() : null,
    image_width: input.imagePath ? input.imageWidth : null,
    image_height: input.imagePath ? input.imageHeight : null,
    published_at: new Date(input.publishedAt).toISOString(),
    status: input.status,
  };

  let postId = input.id;
  let previousImagePath: string | null = null;

  if (postId) {
    const { data: existing } = await supabase.from("posts").select("image_path").eq("id", postId).maybeSingle();
    if (!existing) return { ok: false, error: "הפוסט לא נמצא." };
    previousImagePath = existing.image_path;
    const { error } = await supabase.from("posts").update(row).eq("id", postId);
    if (error) return { ok: false, error: "השמירה נכשלה. נסי שוב." };
  } else {
    const { data, error } = await supabase.from("posts").insert(row).select("id").single();
    if (error || !data) return { ok: false, error: "השמירה נכשלה. נסי שוב." };
    postId = data.id;
  }

  const pollError = await savePoll(supabase, postId!, input.poll);
  if (pollError) return { ok: false, error: pollError };

  if (previousImagePath && previousImagePath !== input.imagePath) {
    await supabase.storage.from(POST_IMAGES_BUCKET).remove([previousImagePath]);
  }

  revalidateFeed();
  revalidatePath("/admin");
  return { ok: true, id: postId! };
}

type UserClient = Awaited<ReturnType<typeof createUserClient>>;

/** Creates, updates or removes the post's poll. Options keep their ids so existing votes survive label edits. */
async function savePoll(supabase: UserClient, postId: string, poll: PostInput["poll"]): Promise<string | null> {
  const { data: existing } = await supabase
    .from("polls")
    .select("id, poll_options(id)")
    .eq("post_id", postId)
    .maybeSingle();

  if (!poll) {
    if (existing) await supabase.from("polls").delete().eq("id", existing.id);
    return null;
  }

  const pollRow = {
    question: poll.question.trim(),
    closes_at: poll.closesAt ? new Date(poll.closesAt).toISOString() : null,
  };

  let pollId = existing?.id as string | undefined;
  if (pollId) {
    const { error } = await supabase.from("polls").update(pollRow).eq("id", pollId);
    if (error) return "שמירת הסקר נכשלה.";
  } else {
    const { data, error } = await supabase.from("polls").insert({ ...pollRow, post_id: postId }).select("id").single();
    if (error || !data) return "שמירת הסקר נכשלה.";
    pollId = data.id;
  }

  const options = poll.options.filter((option) => option.label.trim());
  const existingIds = new Set<string>((existing?.poll_options ?? []).map((option: { id: string }) => option.id));
  const keptIds = new Set(options.map((option) => option.id).filter((id): id is string => Boolean(id && existingIds.has(id))));

  const removed = [...existingIds].filter((id) => !keptIds.has(id));
  if (removed.length) await supabase.from("poll_options").delete().in("id", removed);

  for (const [position, option] of options.entries()) {
    const label = option.label.trim();
    const { error } =
      option.id && keptIds.has(option.id)
        ? await supabase.from("poll_options").update({ label, position }).eq("id", option.id)
        : await supabase.from("poll_options").insert({ poll_id: pollId, label, position });
    if (error) return "שמירת תשובות הסקר נכשלה.";
  }
  return null;
}

export async function setPostStatus(id: string, status: "draft" | "published") {
  const { supabase } = await requireAdmin();
  if (status !== "draft" && status !== "published") return { ok: false } as const;
  const { error } = await supabase.from("posts").update({ status }).eq("id", id);
  if (error) return { ok: false } as const;
  revalidateFeed();
  revalidatePath("/admin");
  return { ok: true } as const;
}

export async function deletePost(id: string) {
  const { supabase } = await requireAdmin();
  const { data: post } = await supabase.from("posts").select("image_path").eq("id", id).maybeSingle();
  if (!post) return { ok: false } as const;
  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) return { ok: false } as const;
  if (post.image_path) await supabase.storage.from(POST_IMAGES_BUCKET).remove([post.image_path]);
  revalidateFeed();
  revalidatePath("/admin");
  return { ok: true } as const;
}
