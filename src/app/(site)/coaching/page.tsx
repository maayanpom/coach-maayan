import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { CoachingSection } from "@/components/sections/CoachingSection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { PageIntro } from "@/components/shared/PageIntro";
import { Button } from "@/components/ui/button";
import { coachingPrinciples } from "@/content/coaching";

export const metadata: Metadata = {
  title: "ליווי אישי לאורח חיים בריא",
  description:
    "ליווי אישי לבניית הרגלים בריאים ומאוזנים, בקצב שמתאים לשגרה שלכם. בלי דיאטות קיצוניות, עם צעדים קטנים שאפשר להתמיד בהם.",
  alternates: { canonical: "/coaching" },
};

export default function CoachingPage() {
  return (
    <>
      <PageIntro
        eyebrow="ליווי אישי"
        title="ליווי אישי לאורח חיים בריא, בגובה העיניים"
        intro="לא עוד תוכנית שמתחילים ביום ראשון ונוטשים ביום רביעי. בליווי אנחנו בונים יחד הרגלים קטנים ומעשיים, שמתאימים לשגרה, להעדפות ולחיים האמיתיים שלכם."
        image={{
          src: "/images/fresh-ingredients.jpg",
          alt: "מגוון ירקות, פירות, קטניות ודגנים טריים בקערות קטנות, מבט מלמעלה",
        }}
      >
        <Button asChild size="lg">
          <Link href="/contact">
            בואו נבדוק אם הליווי מתאים לי
            <ArrowLeft aria-hidden="true" />
          </Link>
        </Button>
      </PageIntro>

      <section aria-labelledby="principles-title" className="section-y">
        <div className="container-page">
          <h2 id="principles-title" className="text-3xl font-bold sm:text-4xl">
            על מה הליווי נשען
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {coachingPrinciples.map((principle, index) => (
              <li key={principle.title} className="rounded-[var(--radius-card)] border border-line bg-white p-7">
                <span aria-hidden="true" className="font-display text-sm font-bold text-accent-strong">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-xl font-bold">{principle.title}</h3>
                <p className="mt-2 leading-7 text-muted">{principle.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl rounded-xl bg-sage-soft/70 p-5 text-sm leading-7 text-forest-deep">
            הליווי עוסק בהרגלים ובשגרה, ואינו טיפול רפואי או ייעוץ תזונתי קליני. במצבים רפואיים, בהריון והנקה, או כשיש קושי
            מורכב סביב אוכל, חשוב להתייעץ עם רופא או רופאה ועם דיאטן או דיאטנית קלינית מורשים.
          </p>
        </div>
      </section>

      <CoachingSection contactHref="/contact" showDetailsLink={false} />
      <FAQAccordion />
    </>
  );
}
