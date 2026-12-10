import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ContentGrid } from "@/components/content/ContentGrid";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { sortedRecipes, sortedTips } from "@/content/articles";

/** Homepage: newest recipes, then newest tips, each with a link to its own page. */
export function RecipesSection({ limit = 3 }: { limit?: number }) {
  return (
    <section id="recipes" aria-labelledby="recipes-title" className="section-y">
      <div className="container-page">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="recipes-title"
            eyebrow="מתכונים וטיפים"
            title="רעיונות קטנים לשגרה טובה יותר"
            intro="מה שאני משתפת בקהילת הוואטסאפ: מתכונים פשוטים וטיפים מעשיים, לימים שבהם רוצים לאכול טוב בלי להשקיע שעות במטבח."
          />
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-2xl font-bold">מתכונים חדשים</h3>
          <Button asChild variant="outline">
            <Link href="/recipes">
              לכל המתכונים
              <ArrowLeft aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <ContentGrid items={sortedRecipes.slice(0, limit)} headingLevel="h4" />

        <div className="mt-16 mb-6 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-2xl font-bold">טיפים אחרונים</h3>
          <Button asChild variant="outline">
            <Link href="/tips">
              לכל הטיפים
              <ArrowLeft aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <ContentGrid items={sortedTips.slice(0, limit)} headingLevel="h4" />
      </div>
    </section>
  );
}
