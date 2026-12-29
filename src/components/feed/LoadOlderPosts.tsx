"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";

import { loadOlderPosts } from "@/app/(site)/community/actions";
import { Button } from "@/components/ui/button";
import type { FeedPost } from "@/lib/feed-shared";
import { FeedPostCard } from "./FeedPostCard";

type LoadOlderPostsProps = { initialCursor: string; pageSize: number };

/** "Older updates" button that appends further pages of the feed. */
export function LoadOlderPosts({ initialCursor, pageSize }: LoadOlderPostsProps) {
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [cursor, setCursor] = useState(initialCursor);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  function loadMore() {
    setFailed(false);
    startTransition(async () => {
      try {
        const next = await loadOlderPosts(cursor);
        setPosts((current) => [...current, ...next]);
        if (next.length < pageSize) setDone(true);
        if (next.length) setCursor(next[next.length - 1].publishedAt);
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <>
      {posts.map((post) => (
        <li key={post.id}>
          <FeedPostCard post={post} />
        </li>
      ))}
      <li className="flex flex-col items-center gap-3 pt-4">
        {done ? (
          <p className="text-sm text-muted">הגעתם לתחילת הפיד.</p>
        ) : (
          <Button type="button" variant="outline" onClick={loadMore} disabled={pending}>
            {pending && <Loader2 aria-hidden="true" className="animate-spin" />}
            עדכונים קודמים
          </Button>
        )}
        <p role="status" aria-live="polite" className="text-sm text-accent-strong empty:hidden">
          {failed ? "לא הצלחנו לטעון עדכונים נוספים. אפשר לנסות שוב." : ""}
        </p>
      </li>
    </>
  );
}
