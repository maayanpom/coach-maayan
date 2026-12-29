import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { coachingAudience, coachingChallenges, coachingSteps } from "@/content/coaching";
import { externalLinkProps, getWhatsAppChatUrl } from "@/lib/links";

type CoachingSectionProps = {
  /** Where the main CTA leads: the contact section on the homepage, /contact elsewhere. */
  contactHref?: string;
  showDetailsLink?: boolean;
  headingLevel?: "h1" | "h2";
};

export function CoachingSection({
  contactHref = "/#contact",
  showDetailsLink = true,
  headingLevel = "h2",
}: CoachingSectionProps) {
  const whatsappUrl = getWhatsAppChatUrl();

  return (
    <section id="coaching" aria-labelledby="coaching-title" className="section-y relative overflow-hidden bg-forest text-cream">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -start-40 size-[30rem] rounded-full border border-white/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -start-24 size-[30rem] rounded-full border border-white/10" />

      <div className="container-page relative">
        <div className="grid items-end gap-12 lg:grid-cols-[1.3fr_1fr]">
          <SectionHeading
            id="coaching-title"
            as={headingLevel}
            tone="inverted"
            eyebrow="ליווי אישי"
            title="שינוי שנבנה סביב החיים שלכם, ולא להפך"
            intro="ליווי אישי שמתמקד בהרגלים ובשגרה: מה אוכלים, מתי, איך מתכננים, ואיך ממשיכים גם כשהשבוע לא הולך לפי התוכנית. בלי תפריטים נוקשים ובלי הבטחות קסם, אלא דרך שאפשר לחיות איתה."
          />
          <div className="group/img relative mx-auto hidden aspect-[5/4] w-full max-w-md overflow-hidden rounded-[2rem] lg:block">
            <Image
              src="/images/maayan-training.jpg"
              alt="מעיין באימון כוח, מרימה משקולת מעל הראש בחדר כושר"
              fill
              sizes="28rem"
              className="object-cover transition-transform duration-[1.2s] ease-out motion-safe:group-hover/img:scale-105"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="font-sans text-xl font-bold !text-cream">למי הליווי יכול להתאים?</h3>
            <ul className="mt-6 space-y-4">
              {coachingAudience.map((item) => (
                <li key={item} className="flex gap-3 leading-7 text-cream/90">
                  <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-sage text-forest-deep">
                    <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-sans text-xl font-bold !text-cream">אתגרים יומיומיים שאפשר לעבוד עליהם יחד</h3>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {coachingChallenges.map((item) => (
                <li key={item} className="rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-sm text-cream/90">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="font-sans text-xl font-bold !text-cream">איך זה עובד, בקווים כלליים</h3>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {coachingSteps.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                style={{ "--reveal-delay": `${index * 110}ms` } as React.CSSProperties}
                className="relative rounded-[var(--radius-card)] bg-cream p-7 text-ink"
              >
                <span aria-hidden="true" className="font-display text-5xl font-bold leading-none text-accent-strong">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-5 text-xl font-bold">
                  <span className="sr-only">שלב {index + 1}: </span>
                  {step.title}
                </h4>
                <p className="mt-3 leading-7 text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 flex flex-col items-start gap-6 border-t border-white/15 pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-lg leading-8 text-cream/90">
            לא בטוחים אם זה מתאים? בשיחת היכרות טלפונית של כחצי שעה, ללא עלות, נבדוק יחד בלי התחייבות.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="light" size="lg">
              <Link href={contactHref}>
                בואו נבדוק אם הליווי מתאים לי
                <ArrowLeft aria-hidden="true" />
              </Link>
            </Button>
            {whatsappUrl && (
              <Button asChild variant="ghostLight" size="lg">
                <a href={whatsappUrl} {...externalLinkProps}>
                  <MessageCircle aria-hidden="true" />
                  הודעה בוואטסאפ
                  <span className="sr-only">(נפתח בוואטסאפ)</span>
                </a>
              </Button>
            )}
            {showDetailsLink && !whatsappUrl && (
              <Button asChild variant="ghostLight" size="lg">
                <Link href="/coaching">כל הפרטים על הליווי</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
