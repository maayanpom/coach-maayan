import type { Metadata } from "next";
import { Check, MessageCircle } from "lucide-react";

import { PageIntro } from "@/components/shared/PageIntro";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { externalLinkProps, getWhatsAppChatUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: "מארזים לעובדים",
  description: "מתנה שימושית לעובדים עסוקים: מארזים לאורח חיים בריא, לחג או לאירוע, בהתאמה לתקציב הארגון.",
  alternates: { canonical: "/organizations" },
};

const contents = ["Wake-שייק", "My-שיא", "שייקר", "חוברת דיגיטלית"];

const howItWorks = [
  "מגוון מארזים לבחירה, בהתאמה לתקציב הארגון",
  "אפשרות להוסיף מוצר ממותג",
  "משלוח למשרד או ישירות לבית העובד",
];

export default function OrganizationsPage() {
  const whatsappUrl = getWhatsAppChatUrl(siteConfig.whatsapp.organizationsMessage);

  return (
    <>
      <PageIntro
        eyebrow="מארזים לעובדים"
        title="מתנה שימושית לעובדים עסוקים"
        intro="מארזים לאורח חיים בריא שנכנסים לשגרה של העובדים, גם בימים הכי עמוסים. מתאים למנהלות רווחה ולמשאבי אנוש שמחפשות מתנה לחג או לאירוע, בהתאמה לתקציב הארגון."
      />

      <section aria-labelledby="contents-title" className="section-y">
        <div className="container-page">
          <h2 id="contents-title" className="text-3xl font-bold sm:text-4xl">
            מה יכול להיות במארז
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contents.map((item, index) => (
              <li key={item} className="rounded-[var(--radius-card)] border border-line bg-white p-7">
                <span aria-hidden="true" className="font-display text-sm font-bold text-accent-strong">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-xl font-bold">{item}</h3>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 text-3xl font-bold sm:text-4xl">איך זה עובד</h2>
          <ul className="mt-8 max-w-2xl space-y-4">
            {howItWorks.map((item) => (
              <li key={item} className="flex gap-3 text-lg leading-8">
                <Check aria-hidden="true" className="mt-1.5 size-5 shrink-0 text-forest" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pb-20 md:pb-28">
        <div className="container-page">
          {whatsappUrl && (
            <div className="rounded-[2rem] bg-forest px-6 py-12 text-center sm:px-12 md:py-16">
              <Button
                asChild
                variant="light"
                size="lg"
                className="h-auto min-h-14 max-w-full whitespace-normal py-3 text-center"
              >
                <a href={whatsappUrl} {...externalLinkProps}>
                  <MessageCircle aria-hidden="true" />
                  לשיחה קצרה על מארז לארגון שלכם
                  <span className="sr-only">(נפתח בוואטסאפ)</span>
                </a>
              </Button>
            </div>
          )}
          <p className="mt-6 text-center text-sm text-muted">Wake-שייק ו-My-שיא הם מוצרי HoldOn שאני משווקת.</p>
        </div>
      </div>
    </>
  );
}
