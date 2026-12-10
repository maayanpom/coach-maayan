import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ContentGrid } from "@/components/content/ContentGrid";
import { FilterableContentGrid } from "@/components/content/FilterableContentGrid";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageIntro } from "@/components/shared/PageIntro";
import { recipeCategories, sortedRecipes } from "@/content/articles";
import { dessertBooklet } from "@/content/booklets";
import { siteConfig } from "@/config/site";

const balancedMealRecipes = sortedRecipes.filter((recipe) => recipe.usesProduct);
const otherRecipes = sortedRecipes.filter((recipe) => !recipe.usesProduct);

export const metadata: Metadata = {
  title: "מתכונים",
  description: "מתכונים פשוטים ומאוזנים מקהילת \"פשוט לבחור בריא\": ארוחות מהירות, מנות עיקריות, סלטים, מאפים ומתוקים.",
  alternates: { canonical: "/recipes" },
};

export default function RecipesPage() {
  return (
    <>
      <PageIntro
        eyebrow="מתכונים"
        title="אוכל טוב, בלי לסבך"
        intro="המתכונים שאני משתפת בקהילה: קלים להכנה, עם מצרכים שיש בבית, לימים שבהם רוצים לאכול טוב בלי להשקיע שעות במטבח."
      />
      <section aria-labelledby="balanced-meals-title" className="bg-sage-soft/60 py-16 md:py-20">
        <div className="container-page">
          <SectionHeading
            id="balanced-meals-title"
            eyebrow="עם וויק-שייק"
            title="מתכונים שהם ארוחה מאוזנת"
            intro="שייקים וקינוחים שמכינים מאבקת הוויק-שייק, עם חלבון, סיבים, ויטמינים ומינרלים. מתאימים לבוקר עמוס, לערב בלי כוח לבשל, או לרגע שמתחשק משהו מתוק."
          />

          <Link
            href="/recipes/booklet"
            className="group mt-10 grid items-center gap-6 overflow-hidden rounded-[var(--radius-card)] border border-line bg-white sm:grid-cols-[12rem_1fr]"
          >
            <div className="relative aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-36">
              <Image src={dessertBooklet.coverImage} alt="" fill sizes="(min-width: 640px) 12rem, 100vw" className="object-cover" />
            </div>
            <div className="p-6 sm:ps-0">
              <p className="text-sm font-semibold text-accent-strong">ספרון מתכונים להורדה</p>
              <p className="mt-1 text-2xl font-bold text-forest-deep">{dessertBooklet.title}</p>
              <p className="mt-1 text-muted">{dessertBooklet.subtitle}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 font-semibold text-forest underline-offset-4 group-hover:underline">
                לספרון
                <ArrowLeft aria-hidden="true" className="size-4" />
              </span>
            </div>
          </Link>

          <div className="mt-10">
            <ContentGrid items={balancedMealRecipes} />
          </div>

          <p className="mt-8 text-sm leading-7 text-muted">
            המתכונים כוללים את הוויק-שייק של {siteConfig.affiliate.retailerName}, מוצר שאני משתמשת בו וממליצה עליו.{" "}
            <Link href="/#recommendations" className="font-semibold text-forest underline underline-offset-4">
              פרטים על המוצר
            </Link>
            . {siteConfig.affiliate.disclosure}
          </p>
        </div>
      </section>

      <section aria-labelledby="all-recipes-title" className="section-y">
        <div className="container-page">
          <SectionHeading id="all-recipes-title" title="כל שאר המתכונים" className="mb-10" />
          <FilterableContentGrid items={otherRecipes} categories={recipeCategories} />
        </div>
      </section>
      <CtaBand
        title="רוצים עוד מתכונים כאלה?"
        text="בקהילת הוואטסאפ אני משתפת מתכונים וטיפים באופן קבוע, ובליווי האישי אפשר לבנות שגרה שמתאימה בדיוק לך."
      />
    </>
  );
}
