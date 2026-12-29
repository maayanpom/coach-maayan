import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { coachingPrinciples } from "@/content/coaching";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y bg-white">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div aria-hidden="true" className="absolute -bottom-5 -start-5 h-2/3 w-2/3 rounded-3xl bg-accent-soft" />
          <div className="group/img relative aspect-[4/5] w-full overflow-hidden shape-arch bg-sage-soft">
            <Image
              src="/images/maayan-portrait.jpg"
              alt="מעיין פאר מחייכת, בחולצה לבנה על רקע בהיר"
              fill
              sizes="(min-width: 1024px) 28rem, 24rem"
              className="object-cover transition-transform duration-[1.2s] ease-out motion-safe:group-hover/img:scale-105"
            />
          </div>
        </div>

        <div>
          <SectionHeading
            id="about-title"
            eyebrow="נעים להכיר"
            title="היי, אני מעיין"
            intro={
              <>
                <p>
                  אני מאמנת לאורח חיים בריא, אבל לפני הכול, אני אישה שעברה בעצמה את הדרך שאני מזמינה אתכם לצעוד בה.
                  בשנים האחרונות עברתי תהליך משמעותי: ירידה במשקל, עיצוב וחיטוב הגוף, שיפור ההרגשה הכללית והתמודדות עם
                  אתגרים בריאותיים שליוו אותי שנים. למדתי להקשיב לגוף שלי ולבנות שגרה שעובדת בשבילי, בלי דיאטות קיצוניות,
                  בלי ויתורים על החיים ובלי גישת ה״הכול או כלום״.
                </p>
                <p className="mt-4">
                  בליווי שלי אני משלבת ידע מקצועי עם ניסיון אישי, ועוזרת לכם ליצור איזון בין תזונה נכונה, פעילות גופנית
                  והרגלים בריאים, בתוך השגרה הקיימת, לצד העבודה, המשפחה וכל מה שהחיים מביאים איתם.
                </p>
                <p className="mt-4">
                  כי בריאות היא לא עוד פרויקט שצריך לסמן עליו וי. היא דרך חיים שאפשר ליהנות ממנה. 🌿
                </p>
              </>
            }
          />

          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {coachingPrinciples.map((principle) => (
              <li key={principle.title} className="border-t-2 border-sage pt-4">
                <h3 className="font-sans text-base font-bold">{principle.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{principle.description}</p>
              </li>
            ))}
          </ul>

          <Button asChild variant="outline" className="mt-10">
            <Link href="/about">
              הסיפור שלי
              <ArrowLeft aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
