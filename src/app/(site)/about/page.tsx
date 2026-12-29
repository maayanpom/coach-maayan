import type { Metadata } from "next";
import Image from "next/image";
import { Award, GraduationCap } from "lucide-react";

import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageIntro } from "@/components/shared/PageIntro";
import { certificates } from "@/content/certificates";
import { coachingPrinciples } from "@/content/coaching";

export const metadata: Metadata = {
  title: "נעים להכיר",
  description: "מעיין פאר, מאמנת לאורח חיים בריא. הסיפור שלי, ההכשרות שלי, ומה חשוב לי בליווי: הרגלים קטנים, איזון ובחירות שמתאימות לחיים האמיתיים.",
  alternates: { canonical: "/about" },
};

/** Maayan's own words, from the content questionnaire. */
const storyParagraphs = [
  "הכול התחיל אחרי הלידה של הבן הקטן שלי. שוב מצאתי את עצמי עם קילוגרמים שהצטברו בהריון ולא הצלחתי להוריד, וגם הפעם דיאטה קונבנציונלית לא באמת עבדה בשבילי. בשלב מסוים החלטתי להפסיק לחפש פתרונות מהירים ולנסות משהו אחר: להתחיל בקטן, לשנות הרגל אחד בכל פעם ולגלות מה באמת עובד עבורי.",
  "קניתי שעון חכם והתחלתי לעקוב אחרי מספר הצעדים שלי. התחלתי מ־6,000 צעדים ביום, ועד מהרה הגעתי ל־8,000 ול־10,000. במקביל, עשיתי שינויים בתזונה: צמצמתי חלק מהפחמימות, הגדלתי את כמות החלבון והכנסתי אימוני כוח לשגרה שלי.",
  "לאט לאט הצטרפו עוד ועוד הרגלים קטנים. בלי קיצוניות, בלי איסורים ובלי לנסות להיות מושלמת. פשוט למדתי להתמיד, להקשיב לגוף שלי ולמצוא את האיזון שמתאים לי.",
  "כך, צעד אחרי צעד, לא רק שהגעתי למשקל ולמראה הגוף שרציתי, אלא גיליתי משהו הרבה יותר משמעותי: את הדרך לחיות בריא, להרגיש טוב וליהנות מהתהליך לאורך זמן.",
  "ההצלחה האישית שלי גרמה לי לרצות להעביר את הידע והניסיון הלאה. הצטרפתי לקהילת המאמנים של FIT-K, וכיום אני מלווה אנשים בתהליכי ירידה במשקל ובניית אורח חיים בריא.",
  "היום אני יודעת ששינוי גדול לא חייב להתחיל בהחלטה גדולה. לפעמים כל מה שצריך הוא צעד אחד קטן, ועוד אחד אחריו. 💜",
];

/** Only what Maayan listed herself. Do not add qualifications she hasn't confirmed. */
const training = [
  "קורס מאמנים לבריאות ואיכות חיים במדיקאוץ' (80 שעות אקדמיות)",
  "הקורס וההתמחות של FIT-K למאמנים ולהתנהלות תזונתית נכונה",
  "לומדת כיום בווינגייט בתחום אורח החיים הבריא ואימוני הכושר",
];

const approachParagraphs = [
  "חשוב לי שהליווי ישתלב בחיים שלכם ולא שהחיים שלכם יצטרכו להסתובב סביבו. אני יודעת שלכל אחד ואחת יש עבודה, משפחה, ילדים, התחייבויות, אירועים וימים עמוסים, ולא תמיד אפשר לתכנן הכול מראש או להתנהל לפי שגרה קבועה.",
  "לכן, אני מאמינה שתהליך מוצלח צריך להיות נוח, גמיש ומותאם למציאות שלכם. יחד נמצא פתרונות שמתאימים לסדר היום שלכם, נבנה הרגלי אכילה שאפשר ליישם גם כשאין זמן לבשל, נשלב פעילות גופנית שמתאימה ליכולות ולזמן הפנוי שלכם ונלמד להתמודד גם עם יציאות, חופשות, אירועים ושינויים בלתי צפויים.",
  "אני לא רוצה שתוותרו על ארוחות משפחתיות, בילויים או הנאות קטנות בדרך למטרה שלכם. להפך, אני רוצה שתלמדו לשלב אותם בצורה מאוזנת, בלי רגשות אשם ובלי תחושה שכל חריגה מהתכנון הורסת את ההתקדמות.",
  "המטרה היא ליצור שגרה שבה הבריאות מקבלת מקום משמעותי, אבל לא משתלטת על החיים. כזו שמאפשרת לכם להתקדם לעבר המטרות שלכם, להרגיש טוב עם עצמכם וליהנות מהדרך, בלי שהשינוי יהפוך לעוד מטלה מעיקה ברשימת המטלות שלכם.",
  "כי אורח חיים בריא באמת הוא כזה שמתאים לחיים שלכם, ולא כזה שדורש מכם לעצור את החיים כדי לקיים אותו.",
];

const lifeMoments = [
  { src: "/images/maayan-gym.jpg", alt: "מעיין בחדר כושר, בבגדי ספורט חומים, ליד מתלה משקולות" },
  { src: "/images/maayan-everyday.jpg", alt: "מעיין בשמלה בצבע בורדו, מצטלמת מול מראה" },
  { src: "/images/maayan-sea.jpg", alt: "מעיין יושבת על סירה במרינה, עם כובע ומשקפי שמש" },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="נעים להכיר"
        title="היי, אני מעיין פאר"
        intro={
          <p>
            התהליך האישי שלי שינה לא רק את הגוף שלי, אלא גם את הדרך שבה אני מסתכלת על בריאות, תזונה ואורח חיים. הוא גרם
            לי להבין ששינוי אמיתי לא מתחיל בהחלטה להיות מושלמים, אלא בבחירות קטנות, בהרגלים נכונים ובעקביות שמתאימה לחיים
            האמיתיים.
          </p>
        }
        image={{ src: "/images/maayan-portrait.jpg", alt: "מעיין פאר מחייכת, בחולצה לבנה על רקע בהיר" }}
      />

      <section aria-labelledby="story-title" className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="story-title" className="text-3xl font-bold sm:text-4xl">
              הסיפור שלי
            </h2>
            <div className="mt-8 rounded-[var(--radius-card)] border border-line bg-white p-7">
              <h3 className="font-sans text-lg font-bold">הכשרות ולימודים</h3>
              <ul className="mt-4 space-y-3">
                {training.map((item) => (
                  <li key={item} className="flex gap-3 leading-7 text-muted">
                    <GraduationCap aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-strong" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-5 text-lg leading-8">
            {storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {certificates.length > 0 && (
        <section aria-labelledby="certificates-title" className="pb-20 md:pb-28">
          <div className="container-page">
            <h2 id="certificates-title" className="text-3xl font-bold sm:text-4xl">
              ההכשרות שלי
            </h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((certificate) => (
                <li key={certificate.id} data-reveal>
                  <figure className="flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
                    <a
                      href={certificate.image}
                      target="_blank"
                      rel="noopener"
                      className="group/cert relative block aspect-[4/3] overflow-hidden bg-cream focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sage/45"
                    >
                      <Image
                        src={certificate.image}
                        alt={certificate.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 90vw"
                        className="object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover/cert:scale-105"
                      />
                      <span className="sr-only">(פתיחת התעודה בגודל מלא בלשונית חדשה)</span>
                    </a>
                    <figcaption className="flex flex-1 flex-col gap-1 p-6">
                      <span className="flex items-center gap-2 font-sans text-lg font-bold text-ink">
                        <Award aria-hidden="true" className="size-5 shrink-0 text-accent-strong" />
                        {certificate.title}
                      </span>
                      <span className="leading-7 text-muted">{certificate.issuer}</span>
                      <span className="text-sm text-muted">{certificate.details}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <BeforeAfter />

      <section aria-labelledby="moments-title" className="pb-20 md:pb-28">
        <div className="container-page">
          <h2 id="moments-title" className="text-3xl font-bold sm:text-4xl">
            קצת מהשגרה שלי
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {lifeMoments.map((photo, index) => (
              <li
                key={photo.src}
                data-reveal
                style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties}
              >
                <div className="group/img relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-sage-soft">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 640px) 30vw, 90vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out motion-safe:group-hover/img:scale-105"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="section-y bg-white">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 id="approach-title" className="text-3xl font-bold sm:text-4xl">
                מה חשוב לי בליווי
              </h2>
              <p className="mt-4 text-xl leading-8 font-semibold text-forest">
                הנוחות שלכם והאיזון בחיים הם חלק בלתי נפרד מהתהליך 💜
              </p>
            </div>
            <div className="space-y-5 leading-8 text-muted">
              {approachParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {coachingPrinciples.map((principle) => (
              <li key={principle.title} className="border-t-2 border-sage pt-5">
                <h3 className="text-xl font-bold">{principle.title}</h3>
                <p className="mt-2 leading-7 text-muted">{principle.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-20 md:pt-28">
        <CtaBand />
      </div>
    </>
  );
}
