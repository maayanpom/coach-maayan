import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BarChart3, ImageIcon, Plus } from "lucide-react";

import { signOut } from "@/app/admin/actions";
import { PostRowActions } from "@/components/admin/PostRowActions";
import { SetupNotice } from "@/components/admin/SetupNotice";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/admin";
import { mapPost, POST_SELECT, type PostRow } from "@/lib/feed";
import { formatPostDate } from "@/lib/feed-shared";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "עדכונים" };

/** Published with a future date: hidden from the site until then. */
function isScheduled(status: "draft" | "published", publishedAt: string) {
  return status === "published" && new Date(publishedAt).getTime() > Date.now();
}

export default async function AdminHomePage() {
  if (!isSupabaseConfigured()) return <SetupNotice />;
  const { supabase, user } = await requireAdmin();

  const { data, error } = await supabase.from("posts").select(POST_SELECT).order("published_at", { ascending: false });
  const rows = (data ?? []) as unknown as PostRow[];
  const posts = rows.map((row) => ({ ...mapPost(row), status: row.status }));

  const pollIds = posts.map((post) => post.poll?.id).filter((id): id is string => Boolean(id));
  const voteTotals: Record<string, number> = {};
  if (pollIds.length) {
    const { data: results } = await supabase.from("poll_results").select("poll_id, votes").in("poll_id", pollIds);
    for (const row of results ?? []) voteTotals[row.poll_id] = (voteTotals[row.poll_id] ?? 0) + row.votes;
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">העדכונים שלי</h1>
          <p className="mt-1 text-sm text-muted" dir="auto">
            מחוברת בתור {user.email}
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/new">
            <Plus aria-hidden="true" />
            עדכון חדש
          </Link>
        </Button>
      </div>

      {error && (
        <p role="alert" className="mt-6 rounded-lg bg-accent-soft/60 p-4 text-sm text-accent-strong">
          לא הצלחנו לטעון את העדכונים. נסי לרענן את העמוד.
        </p>
      )}

      {posts.length === 0 && !error ? (
        <div className="mt-10 rounded-[var(--radius-card)] border border-dashed border-sage bg-white/60 p-10 text-center">
          <h2 className="text-xl font-bold">עוד אין עדכונים</h2>
          <p className="mt-2 text-muted">העדכון הראשון שתפרסמי יופיע בעמוד &quot;מהקהילה&quot; באתר.</p>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {posts.map((post) => {
            const scheduled = isScheduled(post.status, post.publishedAt);
            return (
              <li key={post.id} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
                <div className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-sage-soft text-forest/60">
                  {post.imageUrl ? (
                    <Image src={post.imageUrl} alt="" fill sizes="4rem" className="object-cover" />
                  ) : (
                    <ImageIcon aria-hidden="true" className="size-6" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={cn(
                        "rounded-md px-2 py-0.5 font-semibold",
                        post.status === "published" && !scheduled && "bg-sage-soft text-forest-deep",
                        scheduled && "bg-accent-soft text-accent-strong",
                        post.status === "draft" && "border border-dashed border-line text-muted",
                      )}
                    >
                      {post.status === "draft" ? "טיוטה" : scheduled ? "מתוזמן" : "מפורסם"}
                    </span>
                    <time dateTime={post.publishedAt} className="text-muted">
                      {formatPostDate(post.publishedAt)}
                    </time>
                    {post.poll && (
                      <span className="inline-flex items-center gap-1 text-muted">
                        <BarChart3 aria-hidden="true" className="size-3.5" />
                        {voteTotals[post.poll.id] ?? 0} הצבעות
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 truncate font-semibold text-forest-deep">
                    {post.title || post.body.split("\n")[0] || "עדכון עם תמונה"}
                  </p>
                  <PostRowActions id={post.id} status={post.status} />
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <form action={signOut} className="mt-12 border-t border-line pt-6">
        <button type="submit" className="text-sm font-semibold text-muted underline-offset-4 hover:text-forest hover:underline">
          יציאה מהחשבון
        </button>
      </form>
    </>
  );
}
