import "server-only";

import type { FeedPost } from "@/lib/feed-shared";
import { getPostImageUrl, isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public";

export const FEED_PAGE_SIZE = 10;

export const POST_SELECT =
  "id, title, body, image_path, image_alt, image_width, image_height, status, published_at, polls(id, question, closes_at, poll_options(id, label, position))";

type PollRow = {
  id: string;
  question: string;
  closes_at: string | null;
  poll_options: { id: string; label: string; position: number }[] | null;
};

export type PostRow = {
  id: string;
  title: string | null;
  body: string;
  image_path: string | null;
  image_alt: string | null;
  image_width: number | null;
  image_height: number | null;
  status: "draft" | "published";
  published_at: string;
  // One-to-one relation; PostgREST may return an object or a single-item array.
  polls: PollRow | PollRow[] | null;
};

export function mapPost(row: PostRow): FeedPost {
  const pollRow = Array.isArray(row.polls) ? row.polls[0] : row.polls;
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    imagePath: row.image_path,
    imageUrl: row.image_path ? getPostImageUrl(row.image_path) : null,
    imageAlt: row.image_alt ?? "",
    imageWidth: row.image_width,
    imageHeight: row.image_height,
    publishedAt: row.published_at,
    poll: pollRow
      ? {
          id: pollRow.id,
          question: pollRow.question,
          closesAt: pollRow.closes_at,
          options: [...(pollRow.poll_options ?? [])]
            .sort((a, b) => a.position - b.position)
            .map(({ id, label }) => ({ id, label })),
        }
      : null,
  };
}

/** Published posts, newest first. `before` is the publishedAt of the last post already shown. */
export async function getPublishedPosts({
  limit = FEED_PAGE_SIZE,
  before,
}: { limit?: number; before?: string } = {}): Promise<FeedPost[]> {
  if (!isSupabaseConfigured()) return [];

  let query = createPublicClient()
    .from("posts")
    .select(POST_SELECT)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);
  if (before) query = query.lt("published_at", before);

  const { data, error } = await query;
  if (error) {
    console.error("Failed to load community posts", error.message);
    return [];
  }
  return (data as unknown as PostRow[]).map(mapPost);
}
