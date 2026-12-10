import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Download, Users } from "lucide-react";

import { CtaBand } from "@/components/shared/CtaBand";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { bookletRecipes, dessertBooklet as booklet } from "@/content/booklets";

export const metadata: Metadata = {
  title: `ספרון מתכונים: ${booklet.title}`,
  description: `${booklet.subtitle}. ${booklet.intro}`,
  alternates: { canonical: "/recipes/booklet" },
  openGraph: { images: [{ url: booklet.coverImage, alt: booklet.coverImageAlt }] },
};

export default function BookletPage() {
  const recipes = bookletRecipes(booklet);

  return (
    <>
      <section className="border-b border-line">
        <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 print:block print:py-0">
          <div>
            <Link
              href="/recipes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline print:hidden"
            >
              <ArrowRight aria-hidden="true" className="size-4" />
              לכל המתכונים
            </Link>
            <p className="mt-8 inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-accent-strong">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              ספרון מתכונים
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.15] sm:text-5xl">{booklet.title}</h1>
            <p className="mt-3 text-2xl font-semibold text-forest">{booklet.subtitle}</p>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{booklet.intro}</p>
            <p className="mt-4 text-sm font-semibold text-forest-deep">מאת {siteConfig.name}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row print:hidden">
              <Button asChild size="lg">
                <a href={booklet.pdf} download>
                  <Download aria-hidden="true" />
                  הורדת הספרון (PDF)
                </a>
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sage-soft print:mt-6 print:aspect-auto print:h-[7cm]">
            <Image src={booklet.coverImage} alt={booklet.coverImageAlt} fill preload sizes="(min-width: 1024px) 32rem, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <nav aria-labelledby="toc-title" className="container-page py-12 print:py-4">
        <h2 id="toc-title" className="text-2xl font-bold">
          המתכונים בספרון
        </h2>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe, index) => (
            <li key={recipe.slug}>
              <a
                href={`#${recipe.slug}`}
                className="flex items-center gap-3 rounded-xl border border-line bg-white p-4 font-semibold text-forest-deep transition-colors hover:border-forest/40"
              >
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-sage-soft font-display text-forest">
                  {index + 1}
                </span>
                {recipe.title}
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-6 hidden text-xs leading-5 text-muted print:block">
          המתכונים כוללים את הוויק-שייק של {siteConfig.affiliate.retailerName}, מוצר שאני משתמשת בו וממליצה עליו.{" "}
          {siteConfig.affiliate.disclosure} התוכן הוא מידע כללי והשראה, ואינו מחליף ייעוץ אישי של איש או אשת מקצוע.
          ברגישויות, באלרגיות או במצב רפואי, כדאי להתאים את המתכונים בהתייעצות עם גורם מקצועי.
        </p>
      </nav>

      <div className="container-page space-y-16 pb-20 print:space-y-0 print:pb-0">
        {recipes.map((recipe) => (
          <article
            key={recipe.slug}
            id={recipe.slug}
            aria-labelledby={`${recipe.slug}-title`}
            className="scroll-mt-28 overflow-hidden rounded-[var(--radius-card)] border border-line bg-white print:break-before-page print:break-inside-avoid print:rounded-none print:border-0"
          >
            <div className="grid md:grid-cols-[0.9fr_1.1fr] print:block">
              <div className="relative aspect-[4/3] bg-sage-soft md:aspect-auto md:min-h-80 print:aspect-auto print:h-[8cm] print:min-h-0">
                <Image src={recipe.image!} alt={recipe.imageAlt ?? ""} fill sizes="(min-width: 768px) 28rem, 100vw" className="object-cover" />
              </div>
              <div className="p-7 md:p-10">
                <h2 id={`${recipe.slug}-title`} className="text-3xl font-bold">
                  {recipe.title}
                </h2>
                <p className="mt-3 text-lg leading-8 text-muted">{recipe.excerpt}</p>
                <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {recipe.time && (
                    <div className="flex items-center gap-2">
                      <Clock aria-hidden="true" className="size-4 text-accent-strong" />
                      <dt className="text-muted">זמן הכנה:</dt>
                      <dd className="font-semibold text-forest-deep">{recipe.time}</dd>
                    </div>
                  )}
                  {recipe.servings && (
                    <div className="flex items-center gap-2">
                      <Users aria-hidden="true" className="size-4 text-accent-strong" />
                      <dt className="text-muted">כמות:</dt>
                      <dd className="font-semibold text-forest-deep">{recipe.servings}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-8 grid gap-8 lg:grid-cols-2 print:grid-cols-2">
                  <section aria-label="מצרכים">
                    <h3 className="text-xl font-bold">מצרכים</h3>
                    {recipe.ingredients.map((group, groupIndex) => (
                      <div key={group.title ?? groupIndex} className="mt-4">
                        {group.title && <h4 className="mb-2 font-bold text-forest">{group.title}</h4>}
                        <ul className="space-y-2">
                          {group.items.map((item) => (
                            <li key={item} className="flex gap-3 leading-7">
                              <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-accent" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </section>
                  <section aria-label="אופן ההכנה">
                    <h3 className="text-xl font-bold">אופן ההכנה</h3>
                    <ol className="mt-4 space-y-3">
                      {recipe.steps.map((step, index) => (
                        <li key={step} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="grid size-7 shrink-0 place-items-center rounded-full bg-forest font-display text-sm font-bold text-cream"
                          >
                            {index + 1}
                          </span>
                          <p className="leading-7">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </section>
                </div>

                {recipe.note && <p className="mt-6 rounded-xl bg-sage-soft p-4 leading-7">{recipe.note}</p>}
                <Link
                  href={`/recipes/${recipe.slug}`}
                  className="mt-6 inline-block text-sm font-semibold text-forest underline underline-offset-4 print:hidden"
                >
                  לעמוד המתכון
                </Link>
              </div>
            </div>
          </article>
        ))}

        <p className="text-sm leading-7 text-muted print:hidden">
          המתכונים כוללים את הוויק-שייק של {siteConfig.affiliate.retailerName}, מוצר שאני משתמשת בו וממליצה עליו.{" "}
          {siteConfig.affiliate.disclosure} התוכן הוא מידע כללי והשראה, ואינו מחליף ייעוץ אישי של איש או אשת מקצוע.
          ברגישויות, באלרגיות או במצב רפואי, כדאי להתאים את המתכונים בהתייעצות עם גורם מקצועי.
        </p>
      </div>

      <div className="print:hidden">
        <CtaBand title="רוצים עוד מתכונים כאלה?" text="בקהילת הוואטסאפ אני משתפת מתכונים וטיפים באופן קבוע." />
      </div>
    </>
  );
}
