import Link from "next/link";
import { ArrowRight, Clock, Lightbulb, Users } from "lucide-react";

import { CtaBand } from "@/components/shared/CtaBand";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { siteConfig } from "@/config/site";
import type { Article } from "@/content/articles";
import { ArticleImage } from "./ArticleImage";
import { ContentGrid } from "./ContentGrid";

export function ArticleDetail({ article, related }: { article: Article; related: Article[] }) {
  const isRecipe = article.type === "recipe";
  const back = isRecipe ? { href: "/recipes", label: "לכל המתכונים" } : { href: "/tips", label: "לכל הטיפים" };

  return (
    <>
      <article>
        <header className="container-page pt-10 md:pt-14">
          <Link
            href={back.href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
          >
            <ArrowRight aria-hidden="true" className="size-4" />
            {back.label}
          </Link>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="rounded-md bg-sage-soft px-2.5 py-1 font-semibold text-forest">{article.category}</span>
                <span className="text-muted">{isRecipe ? "מתכון" : "טיפ"}</span>
                {article.isDemo && <DemoBadge />}
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-[1.15] sm:text-5xl">{article.title}</h1>
              <p className="mt-5 text-xl leading-9 text-muted">{article.excerpt}</p>
              {isRecipe && (article.time || article.servings) && (
                <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  {article.time && (
                    <div className="flex items-center gap-2">
                      <Clock aria-hidden="true" className="size-4 text-accent-strong" />
                      <dt className="text-muted">זמן הכנה:</dt>
                      <dd className="font-semibold text-forest-deep">{article.time}</dd>
                    </div>
                  )}
                  {article.servings && (
                    <div className="flex items-center gap-2">
                      <Users aria-hidden="true" className="size-4 text-accent-strong" />
                      <dt className="text-muted">כמות:</dt>
                      <dd className="font-semibold text-forest-deep">{article.servings}</dd>
                    </div>
                  )}
                </dl>
              )}
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sage-soft">
              <ArticleImage article={article} preload sizes="(min-width: 1024px) 36rem, 100vw" />
            </div>
          </div>
        </header>

        <div className="container-page section-y">
          <div className={isRecipe ? "grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16" : "max-w-3xl"}>
            {isRecipe && (
              <aside
                aria-labelledby="ingredients-title"
                className="self-start rounded-[var(--radius-card)] border border-line bg-white p-7 lg:sticky lg:top-28"
              >
                <h2 id="ingredients-title" className="text-2xl font-bold">
                  מצרכים
                </h2>
                {article.ingredients.map((group, groupIndex) => (
                  <div key={group.title ?? groupIndex} className={groupIndex > 0 || group.title ? "mt-6" : "mt-5"}>
                    {group.title && <h3 className="mb-3 text-base font-bold text-forest">{group.title}</h3>}
                    <ul className="space-y-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-3 leading-7">
                          <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </aside>
            )}

            <div className="max-w-2xl">
              <div className="space-y-5 text-lg leading-9">
                {article.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {isRecipe && (
                <section aria-labelledby="steps-title" className="mt-12">
                  <h2 id="steps-title" className="text-2xl font-bold">
                    אופן ההכנה
                  </h2>
                  <ol className="mt-6 space-y-5">
                    {article.steps.map((step, index) => (
                      <li key={step} className="flex gap-4">
                        <span
                          aria-hidden="true"
                          className="grid size-9 shrink-0 place-items-center rounded-full bg-forest font-display font-bold text-cream"
                        >
                          {index + 1}
                        </span>
                        <p className="pt-1 text-lg leading-8">{step}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {!isRecipe && article.points && (
                <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                  {article.points.map((point) => (
                    <li key={point.title} className="rounded-[var(--radius-card)] border border-line bg-white p-6">
                      <h2 className="text-lg font-bold text-forest-deep">{point.title}</h2>
                      <p className="mt-2 leading-7 text-ink/85">{point.text}</p>
                    </li>
                  ))}
                </ul>
              )}

              {!isRecipe && article.closing && (
                <div className="mt-10 space-y-5 text-lg leading-9">
                  {article.closing.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              )}

              {article.note && (
                <aside aria-label="הטיפ שלי" className="mt-10 flex gap-4 rounded-[var(--radius-card)] bg-sage-soft p-6">
                  <Lightbulb aria-hidden="true" className="mt-1 size-6 shrink-0 text-forest" />
                  <div>
                    <p className="font-bold text-forest-deep">הטיפ שלי</p>
                    <p className="mt-1 text-lg leading-8">{article.note}</p>
                  </div>
                </aside>
              )}

              {article.usesProduct && (
                <p className="mt-10 text-sm leading-7 text-muted">
                  {isRecipe ? "המתכון כולל" : "הטיפ מזכיר"} את הוויק-שייק של {siteConfig.affiliate.retailerName}, מוצר שאני
                  משתמשת בו וממליצה עליו.{" "}
                  <Link href="/#recommendations" className="font-semibold text-forest underline underline-offset-4">
                    פרטים על המוצר
                  </Link>
                  . {siteConfig.affiliate.disclosure}
                </p>
              )}

              <p className="mt-12 border-t border-line pt-6 text-sm leading-7 text-muted">
                {isRecipe
                  ? "התוכן הוא מידע כללי והשראה, ואינו מחליף ייעוץ אישי של איש או אשת מקצוע. ברגישויות, באלרגיות או במצב רפואי, כדאי להתאים את המתכון בהתייעצות עם גורם מקצועי."
                  : "התוכן הוא מידע כללי והשראה, ואינו מחליף ייעוץ רפואי או ייעוץ אישי של איש או אשת מקצוע. במצב רפואי, בהריון או בנטילת תרופות, כדאי להתייעץ עם רופא או דיאטנית לפני שינוי בהרגלים."}
              </p>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="pb-20">
          <div className="container-page">
            <h2 id="related-title" className="mb-8 text-3xl font-bold">
              {isRecipe ? "עוד מתכונים" : "עוד טיפים"}
            </h2>
            <ContentGrid items={related} />
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}

/** Same category first, then newest; excludes the current item. */
export function pickRelated<T extends Article>(current: T, pool: T[], count = 3): T[] {
  const others = pool.filter((item) => item.slug !== current.slug);
  const same = others.filter((item) => item.category === current.category);
  const rest = others.filter((item) => item.category !== current.category);
  return [...same, ...rest].slice(0, count);
}
