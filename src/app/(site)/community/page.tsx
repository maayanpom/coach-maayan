import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";

import { FeedPostCard } from "@/components/feed/FeedPostCard";
import { LoadOlderPosts } from "@/components/feed/LoadOlderPosts";
import { CommunityButton } from "@/components/shared/CommunityButton";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageIntro } from "@/components/shared/PageIntro";
import { FEED_PAGE_SIZE, getPublishedPosts } from "@/lib/feed";

export const metadata: Metadata = {
  title: "מהקהילה",
  description: "טיפים, סיפורים, מתכונים וסקרים מקהילת הוואטסאפ של מעיין פאר. עדכון חדש מתפרסם כל כמה ימים.",
  alternates: { canonical: "/community" },
};

// Admin actions revalidate this page on publish; this is only a safety net
// (e.g. for posts scheduled with a future publish date).
export const revalidate = 300;

export default async function CommunityFeedPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <PageIntro
        eyebrow="מהקהילה"
        title="מה חדש בקהילה"
        intro="הטיפים, הסיפורים והמתכונים שאני משתפת בקבוצת הוואטסאפ, במקום אחד. העדכון החדש ביותר תמיד למעלה."
      >
        <CommunityButton variant="primary" fallbackHref="/#community" />
      </PageIntro>

      <section aria-label="עדכונים מהקהילה" className="section-y">
        <div className="container-page">
          {posts.length ? (
            <ol className="mx-auto max-w-2xl space-y-8">
              {posts.map((post, index) => (
                <li key={post.id}>
                  <FeedPostCard post={post} preloadImage={index === 0} />
                </li>
              ))}
              {posts.length === FEED_PAGE_SIZE && (
                <LoadOlderPosts initialCursor={posts[posts.length - 1].publishedAt} pageSize={FEED_PAGE_SIZE} />
              )}
            </ol>
          ) : (
            <div className="mx-auto max-w-xl rounded-[var(--radius-card)] border border-dashed border-sage bg-white/60 p-10 text-center">
              <MessageCircle aria-hidden="true" className="mx-auto size-9 text-sage" />
              <h2 className="mt-4 text-2xl font-bold">העדכונים יופיעו כאן בקרוב</h2>
              <p className="mt-2 leading-7 text-muted">
                בינתיים אפשר להצטרף לקהילה ולקבל את הטיפים והמתכונים ישר לוואטסאפ.
              </p>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
