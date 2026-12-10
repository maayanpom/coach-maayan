import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { FilterableContentGrid } from "@/components/content/FilterableContentGrid";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageIntro } from "@/components/shared/PageIntro";
import { recipeCategories, sortedRecipes } from "@/content/articles";
import { dessertBooklet } from "@/content/booklets";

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
      <section aria-label="ספרון מתכונים" className="container-page pt-12">
        <Link
          href="/recipes/booklet"
          className="group grid items-center gap-6 overflow-hidden rounded-[var(--radius-card)] bg-sage-soft sm:grid-cols-[12rem_1fr]"
        >
          <div className="relative aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-36">
            <Image src={dessertBooklet.coverImage} alt="" fill sizes="(min-width: 640px) 12rem, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:ps-0">
            <p className="text-sm font-semibold text-accent-strong">ספרון מתכונים להורדה</p>
            <p className="mt-1 text-2xl font-bold text-forest-deep">{dessertBooklet.title}</p>
            <p className="mt-1 text-muted">{dessertBooklet.subtitle}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 font-semibold text-forest group-hover:underline underline-offset-4">
              לספרון
              <ArrowLeft aria-hidden="true" className="size-4" />
            </span>
          </div>
        </Link>
      </section>
      <section aria-label="רשימת המתכונים" className="section-y">
        <div className="container-page">
          <FilterableContentGrid items={sortedRecipes} categories={recipeCategories} />
        </div>
      </section>
      <CtaBand
        title="רוצים עוד מתכונים כאלה?"
        text="בקהילת הוואטסאפ אני משתפת מתכונים וטיפים באופן קבוע, ובליווי האישי אפשר לבנות שגרה שמתאימה בדיוק לך."
      />
    </>
  );
}
