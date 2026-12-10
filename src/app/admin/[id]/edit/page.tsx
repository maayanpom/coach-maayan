import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PostEditor } from "@/components/admin/PostEditor";
import { SetupNotice } from "@/components/admin/SetupNotice";
import { requireAdmin } from "@/lib/admin";
import { mapPost, POST_SELECT, type PostRow } from "@/lib/feed";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "עריכת עדכון" };

export default async function EditPostPage({ params }: PageProps<"/admin/[id]/edit">) {
  if (!isSupabaseConfigured()) return <SetupNotice />;
  const { supabase } = await requireAdmin();
  const { id } = await params;

  const { data } = await supabase.from("posts").select(POST_SELECT).eq("id", id).maybeSingle();
  if (!data) notFound();
  const row = data as unknown as PostRow;
  const post = { ...mapPost(row), status: row.status };

  let pollVotes = 0;
  if (post.poll) {
    const { data: results } = await supabase.from("poll_results").select("votes").eq("poll_id", post.poll.id);
    pollVotes = (results ?? []).reduce((sum, result) => sum + result.votes, 0);
  }

  return (
    <>
      <h1 className="mb-8 text-3xl font-bold">עריכת עדכון</h1>
      <PostEditor post={post} pollVotes={pollVotes} />
    </>
  );
}
