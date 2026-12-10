import Image from "next/image";

import { formatPostDate, type FeedPost } from "@/lib/feed-shared";
import { PollWidget } from "./PollWidget";
import { PostBody } from "./PostBody";

export function FeedPostCard({ post, preloadImage = false }: { post: FeedPost; preloadImage?: boolean }) {
  return (
    <article className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
      {post.imageUrl && (
        <Image
          src={post.imageUrl}
          alt={post.imageAlt}
          width={post.imageWidth ?? 1600}
          height={post.imageHeight ?? 1200}
          preload={preloadImage}
          sizes="(min-width: 768px) 42rem, 100vw"
          className="h-auto max-h-[36rem] w-full bg-sage-soft object-cover"
        />
      )}
      <div className="space-y-5 p-6 sm:p-8">
        <header>
          <time dateTime={post.publishedAt} className="text-sm font-medium text-accent-strong">
            {formatPostDate(post.publishedAt)}
          </time>
          {post.title && <h2 className="mt-2 text-2xl font-bold leading-snug sm:text-[1.7rem]">{post.title}</h2>}
        </header>
        {post.body && <PostBody text={post.body} />}
        {post.poll && post.poll.options.length > 0 && <PollWidget poll={post.poll} />}
      </div>
    </article>
  );
}
