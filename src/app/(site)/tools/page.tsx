import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarCheck, ChefHat, Compass, Cookie, Footprints, GlassWater, UtensilsCrossed } from "lucide-react";

import { CtaBand } from "@/components/shared/CtaBand";
import { PageIntro } from "@/components/shared/PageIntro";
import { DinnerGenerator } from "@/components/tools/DinnerGenerator";
import { HabitTracker } from "@/components/tools/HabitTracker";
import { PlateBuilder } from "@/components/tools/PlateBuilder";
import { SnackChecker } from "@/components/tools/SnackChecker";
import { StartQuiz } from "@/components/tools/StartQuiz";
import { StepPlanner } from "@/components/tools/StepPlanner";
import { WaterCalculator } from "@/components/tools/WaterCalculator";

export const metadata: Metadata = {
  title: "כלים לאורח חיים בריא",
  description:
    "כלים חינמיים ופשוטים לשגרה בריאה: שאלון \"מאיפה להתחיל?\", תוכנית צעדים הדרגתית, בונה צלחת מאוזנת, רעיונות לארוחת ערב, בודק נשנוש, מחשבון מים ומעקב הרגלים שבועי.",
  alternates: { canonical: "/tools" },
};

const tools = [
  {
    id: "quiz",
    icon: Compass,
    title: "מאיפה להתחיל?",
    intro: "שש שאלות קצרות, ותקבלו הרגל אחד שהכי שווה להתחיל ממנו. בלי להפוך את כל החיים.",
    tool: <StartQuiz />,
  },
  {
    id: "steps",
    icon: Footprints,
    title: "מדרגות הצעדים",
    intro:
      "ככה אני התחלתי: מ-6,000 צעדים ביום, ובהדרגה עד 10,000. מכניסים את הממוצע של היום ואת היעד, ומקבלים תוכנית שבועית שמעלה את הקצב בלי לקפוץ בבת אחת.",
    tool: <StepPlanner />,
    more: { href: "/tips/move-after-meals", lead: "עוד דרך להוסיף צעדים:", label: "10 דקות של תנועה אחרי הארוחה" },
  },
  {
    id: "plate",
    icon: UtensilsCrossed,
    title: "בונה הצלחת המאוזנת",
    intro:
      "חצי צלחת ירקות, רבע חלבון, רבע פחמימה ומעט שומן טוב. בוחרים ממה שיש בבית ורואים איך הצלחת מתמלאת. בלי לשקול ובלי לספור.",
    tool: <PlateBuilder />,
    more: { href: "/tips/balanced-plate", lead: "רוצים להבין יותר? לטיף:", label: "איך בונים צלחת מאוזנת בלי לספור" },
  },
  {
    id: "dinner",
    icon: ChefHat,
    title: "מה אוכלים הערב?",
    intro: "סמנו מה יש במקרר, ותקבלו רעיון לארוחה מאוזנת שלא דורשת כוחות.",
    tool: <DinnerGenerator />,
  },
  {
    id: "snack",
    icon: Cookie,
    title: "בודק הנשנוש",
    intro: "פתאום חייבים משהו? שלוש שאלות, חצי דקה, ותדעו מה הגוף באמת מבקש.",
    tool: <SnackChecker />,
  },
  {
    id: "water",
    icon: GlassWater,
    title: "כמה מים לשתות ביום?",
    intro: "הערכה פשוטה לפי המשקל והפעילות שלכם, מחולקת לכוסות כדי שיהיה קל לזכור.",
    tool: <WaterCalculator />,
  },
  {
    id: "habits",
    icon: CalendarCheck,
    title: "מעקב הרגלים שבועי",
    intro:
      "שינוי גדול נבנה מהרגל אחד קטן בכל פעם. בוחרים עד שלושה הרגלים לשבוע, ומסמנים כל יום שבו הצלחתם. לא הכול? גם זה מצוין.",
    tool: <HabitTracker />,
  },
];

export default function ToolsPage() {
  return (
    <>
      <PageIntro
        eyebrow="כלים"
        title="כלים לאורח חיים בריא"
        intro={
          <p>
            כמה כלים פשוטים שאני משתמשת בהם בעצמי ועם מי שאני מלווה. הם חינמיים, עובדים ישר מהטלפון, ולא דורשים הרשמה.
          </p>
        }
      >
        <nav aria-label="הכלים בעמוד" className="flex flex-wrap gap-2">
          {tools.map(({ id, icon: Icon, title }) => (
            <a
              key={id}
              href={`#${id}`}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-forest transition-colors hover:border-sage"
            >
              <Icon aria-hidden="true" className="size-4 text-accent-strong" />
              {title}
            </a>
          ))}
        </nav>
      </PageIntro>

      {tools.map(({ id, icon: Icon, title, intro, tool, more }, index) => (
        <section
          key={id}
          id={id}
          aria-labelledby={`${id}-title`}
          className={index % 2 === 0 ? "section-y" : "section-y bg-white"}
        >
          <div className="container-page">
            <div className="max-w-2xl">
              <span className="grid size-12 place-items-center rounded-2xl bg-sage-soft text-forest">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h2 id={`${id}-title`} className="mt-5 text-3xl font-bold sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-lg leading-8 text-muted">{intro}</p>
            </div>
            <div className="mt-10">{tool}</div>
            {more && (
              <p className="mt-8 text-base">
                <span className="text-muted">{more.lead} </span>
                <Link
                  href={more.href}
                  className="inline-flex items-center gap-1.5 font-semibold text-forest underline decoration-accent decoration-2 underline-offset-4"
                >
                  {more.label}
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </Link>
              </p>
            )}
          </div>
        </section>
      ))}

      <div className="container-page pt-12">
        <p className="mx-auto max-w-2xl text-center text-sm leading-6 text-muted">
          הכלים נועדו להשראה ולתרגול הרגלים, והם אינם תחליף לייעוץ רפואי. אם יש לכם מצב רפואי, כדאי להתייעץ עם רופא לפני
          שינוי בפעילות או באכילה.
        </p>
      </div>

      <div className="pt-12">
        <CtaBand
          title="רוצה שנבנה את זה יחד?"
          text="בליווי האישי נהפוך את הכלים האלה לשגרה שמתאימה בדיוק לחיים שלכם. אפשר להתחיל בשיחת היכרות קצרה, ללא עלות."
        />
      </div>
    </>
  );
}
