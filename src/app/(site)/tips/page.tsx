import type { Metadata } from "next";

import { FilterableContentGrid } from "@/components/content/FilterableContentGrid";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageIntro } from "@/components/shared/PageIntro";
import { sortedTips, tipCategories } from "@/content/articles";

export const metadata: Metadata = {
  title: "טיפים",
  description: "טיפים קצרים ומעשיים לשגרה בריאה ומאוזנת: אכילה מאוזנת, חשקים למתוק, הרגלים, תנועה וחגים.",
  alternates: { canonical: "/tips" },
};

export default function TipsPage() {
  return (
    <>
      <PageIntro
        eyebrow="טיפים"
        title="צעד קטן אחד בכל פעם"
        intro={'הטיפים שאני משתפת בקהילה: רעיונות קצרים ומעשיים שאפשר ליישם כבר היום, בלי קיצוניות ובלי "הכול או כלום".'}
      />
      <section aria-label="רשימת הטיפים" className="section-y">
        <div className="container-page">
          <FilterableContentGrid items={sortedTips} categories={tipCategories} />
        </div>
      </section>
      <CtaBand
        title="רוצים טיפ כזה בכל שבוע?"
        text="בקהילת הוואטסאפ אני משתפת טיפים ומתכונים באופן קבוע, ובליווי האישי אפשר לבנות שגרה שמתאימה בדיוק לכם."
      />
    </>
  );
}
