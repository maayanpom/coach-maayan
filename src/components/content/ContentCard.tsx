import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";

import { DemoBadge } from "@/components/shared/DemoBadge";
import { articleHref, type Article } from "@/content/articles";
import { ArticleImage } from "./ArticleImage";

export function ContentCard({
  article,
  headingLevel = "h3",
}: {
  article: Article;
  headingLevel?: "h2" | "h3" | "h4";
}) {
  const Heading = headingLevel;
  const time = article.type === "recipe" ? article.time : undefined;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgba(38,58,48,0.35)] has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-accent-strong">
      <div className="relative aspect-[4/3] overflow-hidden bg-sage-soft">
        <ArticleImage
          article={article}
          sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-4 start-4 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-forest">
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {(article.type === "recipe" || article.isDemo) && (
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted">
            {article.type === "recipe" && <span>מתכון</span>}
            {time && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock aria-hidden="true" className="size-3.5" />
                  {time}
                </span>
              </>
            )}
            {article.isDemo && <DemoBadge className="ms-auto" />}
          </div>
        )}
        <Heading className="text-xl font-bold leading-snug">
          <Link
            href={articleHref(article)}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-focus-within:underline decoration-accent underline-offset-4"
          >
            {article.title}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 leading-7 text-muted">{article.excerpt}</p>
        <span
          aria-hidden="true"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest"
        >
          {article.type === "recipe" ? "למתכון המלא" : "לטיפ המלא"}
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
        </span>
      </div>
    </article>
  );
}
