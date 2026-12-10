"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, RotateCcw, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { trackEvent } from "@/lib/analytics";
import { isInquiryConfigured, isValidContact, sendInquiry } from "@/lib/inquiry";
import { prefillHabit } from "./HabitTracker";
import { OptionButton, ToolResultActions } from "./ToolResultActions";

/** Order also breaks ties: the easier area to start with wins (as in the spec). */
const AREAS = ["water", "veg", "morning", "evening", "snacks", "movement", "sleep"] as const;
type Area = (typeof AREAS)[number];
type Points = Partial<Record<Area, number>>;

type Question = { title: string; options: { label: string; points: Points }[] };

const questions: Question[] = [
  {
    title: "איך נראה הבוקר שלכם?",
    options: [
      { label: "רק קפה ויוצאים", points: { morning: 2 } },
      { label: "משהו מהיר, בעיקר לחם או מאפה", points: { morning: 1 } },
      { label: "ארוחה עם חלבון", points: {} },
    ],
  },
  {
    title: "כמה מים אתם שותים ביום?",
    options: [
      { label: "כמעט שוכחים", points: { water: 2 } },
      { label: "כמה כוסות", points: { water: 1 } },
      { label: "יש בקבוק שתמיד איתנו", points: {} },
    ],
  },
  {
    title: "כמה ירקות יש לכם ביום?",
    options: [
      { label: "כמעט לא", points: { veg: 2 } },
      { label: "בארוחה אחת", points: { veg: 1 } },
      { label: "כמעט בכל ארוחה", points: {} },
    ],
  },
  {
    title: "מתי הכי קשה לכם עם אוכל?",
    options: [
      { label: "אחר הצהריים", points: { snacks: 2, morning: 1 } },
      { label: "בערב", points: { evening: 2 } },
      { label: "כשאנחנו מחוץ לבית", points: { snacks: 2 } },
      { label: "לא ממש קשה", points: {} },
    ],
  },
  {
    title: "כמה תנועה יש לכם בשבוע?",
    options: [
      { label: "כמעט אין", points: { movement: 2 } },
      { label: "הליכה פה ושם", points: { movement: 1 } },
      { label: "מתאמנים באופן קבוע", points: {} },
    ],
  },
  {
    title: "איך השינה שלכם?",
    options: [
      { label: "הולכים לישון מאוחר וקמים עייפים", points: { sleep: 2 } },
      { label: "משתנה", points: { sleep: 1 } },
      { label: "טובה", points: {} },
    ],
  },
];

type Outcome = {
  label: string;
  title: string;
  why: string;
  step: string;
  tip: { href: string; title: string };
  tool: { anchor: string; title: string; habit?: string };
};

const outcomes: Record<Area, Outcome> = {
  water: {
    label: "מים",
    title: "מתחילים מכוס",
    why: "מים הם ההרגל הכי קל להתחיל בו, וכשהוא נכנס לשגרה קל יותר לשים לב גם לרעב ולשובע. לא צריך לשנות שום דבר אחר בינתיים.",
    step: "כוס מים לפני כל ארוחה",
    tip: { href: "/tips/water-before-meals", title: "כוס מים לפני כל ארוחה" },
    tool: { anchor: "water", title: "מחשבון מים" },
  },
  veg: {
    label: "ירקות",
    title: "חצי צלחת ירוקה",
    why: "ירקות מוסיפים נפח, סיבים ושובע לכל ארוחה. מתחילים מירק אחד, ולאט לאט הצלחת מתמלאת.",
    step: "ירק אחד בכל ארוחה, גם בבוקר",
    tip: { href: "/tips/whats-missing-on-my-plate", title: "מה חסר לי בצלחת?" },
    tool: { anchor: "plate", title: "בונה הצלחת" },
  },
  morning: {
    label: "בוקר",
    title: "בוקר שמחזיק עד הצהריים",
    why: "ארוחת בוקר עם חלבון עוזרת להגיע לצהריים בלי רעב גדול. ככה גם אחר הצהריים נראה רגוע יותר.",
    step: "חלבון בארוחת הבוקר (ביצה, יוגורט, קוטג')",
    tip: { href: "/tips/eat-every-three-hours", title: "חייבים לאכול כל 3 שעות? לא בהכרח" },
    tool: { anchor: "habits", title: "מעקב הרגלים", habit: "ארוחת בוקר עם חלבון" },
  },
  evening: {
    label: "ערב",
    title: "עוברים את מבחן הערב",
    why: "בערב, אחרי יום ארוך, הכי קשה להחליט מה לאכול. כשיש משהו מוכן מראש, ההחלטה כבר קלה.",
    step: "להכין מראש ארוחת ערב אחת קלה לשבוע",
    tip: { href: "/tips/evening-test", title: "איך עוברים את \"מבחן הערב\"" },
    tool: { anchor: "dinner", title: "מה אוכלים הערב?" },
  },
  snacks: {
    label: "נשנושים",
    title: "החשק מתחיל לפני השוקולד",
    why: "רוב החשקים מגיעים כשעבר הרבה זמן מהארוחה או כשאין משהו טוב בהישג יד. קצת תכנון מראש עושה הבדל גדול.",
    step: "ערכת חירום בתיק, ונשנוש עם חלבון אחר הצהריים",
    tip: { href: "/tips/availability-rule-emergency-snacks", title: "חוק הזמינות: ערכת חירום בתיק" },
    tool: { anchor: "snack", title: "בודק הנשנוש" },
  },
  movement: {
    label: "תנועה",
    title: "צעד אחרי צעד",
    why: "לא צריך להתחיל מאימון. כמה דקות של הליכה אחרי ארוחה הן התחלה מצוינת, ומשם אפשר להוסיף.",
    step: "10 דקות הליכה אחרי ארוחה אחת ביום",
    tip: { href: "/tips/move-after-meals", title: "10 דקות של תנועה אחרי הארוחה" },
    tool: { anchor: "steps", title: "מדרגות הצעדים" },
  },
  sleep: {
    label: "שינה",
    title: "הלילה מתחיל בערב",
    why: "כשישנים טוב יותר, קל יותר לבחור טוב גם באוכל ובתנועה. מתחילים משגרת ערב קטנה.",
    step: "חצי שעה בלי מסכים לפני השינה, 3 ערבים בשבוע",
    tip: { href: "/tips/keep-your-muscles", title: "רוצים להרגיש צעירים יותר? שומרים על השרירים" },
    tool: { anchor: "habits", title: "מעקב הרגלים", habit: "שינה לפני 23:00" },
  },
};

/** Highest score wins; ties go to the area that comes first in AREAS. Null when everything scored 0. */
export function pickArea(answers: number[]): Area | null {
  const totals = Object.fromEntries(AREAS.map((area) => [area, 0])) as Record<Area, number>;
  answers.forEach((choice, index) => {
    const points = questions[index]?.options[choice]?.points ?? {};
    for (const [area, value] of Object.entries(points)) totals[area as Area] += value ?? 0;
  });
  let best: Area | null = null;
  for (const area of AREAS) if (totals[area] > 0 && (best === null || totals[area] > totals[best])) best = area;
  return best;
}

function MedicalNote() {
  return (
    <p className="mt-6 border-t border-line pt-4 text-xs leading-5 text-muted">
      השאלון נותן רעיון כללי להתחלה, ולא מחליף ייעוץ רפואי. אם יש לכם מצב רפואי, הריון או טיפול תרופתי, כדאי להתייעץ עם
      הרופא או הרופאה שלכם.
    </p>
  );
}

type FormStatus = "idle" | "submitting" | "success" | "error";

function LeadForm({ area, answers }: { area: Area; answers: number[] }) {
  const formId = useId();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; contact?: string; consent?: string }>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const configured = isInquiryConfigured();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "נשמח לדעת איך לפנות אליכם (לפחות 2 תווים)";
    if (!contact.trim()) next.contact = "צריך להשאיר אימייל או מספר טלפון";
    else if (!isValidContact(contact)) next.contact = "זה לא נראה כמו אימייל או מספר טלפון תקין";
    if (!consent) next.consent = "כדי לשלוח צריך לסמן את האישור";
    setErrors(next);
    const firstInvalid = (["name", "contact", "consent"] as const).find((key) => next[key]);
    if (firstInvalid) {
      document.getElementById(`${formId}-${firstInvalid}`)?.focus();
      return;
    }
    if (new FormData(event.currentTarget).get("company")) return; // honeypot

    setStatus("submitting");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45000);
    try {
      const details = Object.fromEntries(
        answers.map((choice, index) => [questions[index].title, questions[index].options[choice].label]),
      );
      await sendInquiry(
        {
          name: name.trim(),
          contact: contact.trim(),
          topic: `שאלון: ${outcomes[area].label}`,
          message: `תוצאת השאלון "מאיפה להתחיל?": ${outcomes[area].title} (${outcomes[area].step})`,
          source: "website-start-quiz",
          details,
        },
        controller.signal,
      );
      setStatus("success");
      trackEvent("quiz_lead_submitted", { area });
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="mt-8 rounded-xl border border-sage bg-white p-6 text-center">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-9 text-forest" />
        <p className="mt-3 text-lg font-semibold">קיבלתי! אחזור אליכם תוך 48 שעות.</p>
      </div>
    );
  }

  const describedBy = (key: "name" | "contact" | "consent") => (errors[key] ? `${formId}-${key}-error` : undefined);
  const errorText = (key: "name" | "contact" | "consent") =>
    errors[key] ? (
      <p id={`${formId}-${key}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-accent-strong">
        <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
        {errors[key]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={submit} className="mt-8 rounded-xl border border-line bg-white p-5 sm:p-6" aria-labelledby={`${formId}-title`}>
      <h4 id={`${formId}-title`} className="text-xl font-bold">
        רוצים שנבנה את זה יחד?
      </h4>
      <p className="mt-1 leading-7 text-muted">
        לא חובה. אפשר להשאיר פרטים, ואחזור אליכם לשיחת היכרות קצרה על ליווי אישי.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${formId}-name`}>שם *</Label>
          <Input
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
          />
          {errorText("name")}
        </div>
        <div>
          <Label htmlFor={`${formId}-contact`}>טלפון או אימייל *</Label>
          <Input
            id={`${formId}-contact`}
            name="contact"
            dir="ltr"
            className="text-end"
            autoComplete="on"
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            aria-invalid={errors.contact ? true : undefined}
            aria-describedby={describedBy("contact")}
          />
          {errorText("contact")}
        </div>
      </div>
      <div className="hidden" aria-hidden="true">
        <label>
          חברה
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="mt-4">
        <label htmlFor={`${formId}-consent`} className="flex min-h-11 cursor-pointer items-start gap-3 leading-7">
          <input
            id={`${formId}-consent`}
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describedBy("consent")}
            className="mt-1.5 size-5 shrink-0 accent-forest"
          />
          <span>אני מאשר/ת שמעיין תחזור אליי לגבי ליווי אישי</span>
        </label>
        {errorText("consent")}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button type="submit" disabled={status === "submitting" || !configured}>
          {status === "submitting" ? "שולחים..." : "שלחו לי"}
        </Button>
        <Link href="/privacy" className="min-h-11 content-center text-sm text-forest underline underline-offset-4">
          מדיניות הפרטיות
        </Link>
      </div>
      {!configured && <p className="mt-3 text-sm text-muted">הטופס עוד לא מחובר. אפשר לפנות דרך עמוד יצירת הקשר.</p>}
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm text-accent-strong">
          משהו השתבש בשליחה. אפשר לנסות שוב, או לכתוב לי דרך{" "}
          <Link href="/contact" className="underline underline-offset-4">
            עמוד יצירת הקשר
          </Link>
          .
        </p>
      )}
    </form>
  );
}

export function StartQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const total = questions.length;
  const question = questions[step];

  function choose(choice: number) {
    if (!started.current) {
      started.current = true;
      trackEvent("tool_start", { tool: "start_quiz" });
    }
    setAnswers((prev) => prev.map((value, index) => (index === step ? choice : value)));
  }

  function next() {
    if (answers[step] === null) return;
    if (step < total - 1) {
      setStep(step + 1);
      return;
    }
    setDone(true);
    trackEvent("tool_complete", { tool: "start_quiz", area: pickArea(answers as number[]) ?? "none" });
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function restart() {
    setStep(0);
    setAnswers(questions.map(() => null));
    setDone(false);
  }

  if (done) {
    const picked = answers as number[];
    const area = pickArea(picked);
    if (!area) {
      return (
        <div className="rounded-[var(--radius-card)] bg-sage-soft p-6 sm:p-8">
          <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none">
            אתם כבר עושים הרבה דברים נכון
          </h3>
          <p className="mt-3 max-w-2xl text-lg leading-8">מוזמנים לקהילה לרעיונות קטנים להמשך.</p>
          <ToolResultActions tool="start_quiz">
            <Button type="button" variant="outline" onClick={restart}>
              <RotateCcw aria-hidden="true" />
              להתחיל מחדש
            </Button>
          </ToolResultActions>
          <MedicalNote />
        </div>
      );
    }
    const outcome = outcomes[area];
    return (
      <div className="rounded-[var(--radius-card)] bg-sage-soft p-6 sm:p-8">
        <p className="text-sm font-semibold text-accent-strong">ההרגל שהכי שווה להתחיל ממנו</p>
        <h3 ref={headingRef} tabIndex={-1} className="mt-1 text-2xl font-bold outline-none">
          {outcome.title}
        </h3>
        <p className="mt-3 max-w-2xl text-lg leading-8">{outcome.why}</p>
        <div className="mt-5 rounded-xl border-2 border-forest/20 bg-white p-5">
          <p className="text-sm font-semibold text-accent-strong">הצעד הראשון לשבוע הזה</p>
          <p className="mt-1 text-lg font-semibold leading-8 text-forest-deep">{outcome.step}</p>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Link
            href={outcome.tip.href}
            onClick={() => trackEvent("tool_tip_click", { tool: "start_quiz", tip: outcome.tip.href })}
            className="flex min-h-11 items-start gap-3 rounded-xl bg-white p-4 transition-colors hover:bg-cream"
          >
            <Lightbulb aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-strong" />
            <span>
              <span className="block text-sm text-muted">הטיפ המתאים</span>
              <span className="font-semibold text-forest">{outcome.tip.title}</span>
            </span>
          </Link>
          <a
            href={`#${outcome.tool.anchor}`}
            onClick={() => {
              if (outcome.tool.habit) prefillHabit(outcome.tool.habit);
              trackEvent("quiz_tool_click", { tool: outcome.tool.anchor });
            }}
            className="flex min-h-11 items-start gap-3 rounded-xl bg-white p-4 transition-colors hover:bg-cream"
          >
            <Wrench aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-strong" />
            <span>
              <span className="block text-sm text-muted">הכלי המתאים</span>
              <span className="font-semibold text-forest">{outcome.tool.title}</span>
              {outcome.tool.habit && (
                <span className="block text-sm text-muted">ההרגל &quot;{outcome.tool.habit}&quot; יתווסף למעקב</span>
              )}
            </span>
          </a>
        </div>
        <ToolResultActions
          tool="start_quiz"
          share={{
            label: "שלחו לי את התוצאה לוואטסאפ",
            lines: [
              `מאיפה להתחיל? ${outcome.title}`,
              `הצעד הראשון לשבוע הזה: ${outcome.step}`,
              "",
              `טיפ: ${outcome.tip.title}`,
            ],
          }}
        >
          <Button type="button" variant="outline" onClick={restart}>
            <RotateCcw aria-hidden="true" />
            להתחיל מחדש
          </Button>
        </ToolResultActions>
        <LeadForm area={area} answers={picked} />
        <MedicalNote />
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4 text-sm text-muted">
        <span>
          שאלה {step + 1} מתוך {total}
        </span>
        <div
          role="progressbar"
          aria-label="התקדמות"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={step + 1}
          className="h-2 w-32 overflow-hidden rounded-full bg-sage-soft"
        >
          <div className="h-full rounded-full bg-forest transition-[width]" style={{ width: `${((step + 1) / total) * 100}%` }} />
        </div>
      </div>
      <fieldset className="mt-5">
        <legend className="text-xl font-bold">{question.title}</legend>
        <div role="radiogroup" aria-label={question.title} className="mt-4 grid gap-2 sm:grid-cols-2">
          {question.options.map((option, index) => (
            <OptionButton key={option.label} selected={answers[step] === index} onClick={() => choose(index)}>
              {option.label}
            </OptionButton>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex items-center justify-between gap-3">
        {step > 0 ? (
          <Button type="button" variant="link" onClick={() => setStep(step - 1)}>
            <ArrowRight aria-hidden="true" />
            חזרה
          </Button>
        ) : (
          <span />
        )}
        <Button type="button" onClick={next} disabled={answers[step] === null}>
          {step < total - 1 ? "הבא" : "מה התוצאה?"}
          <ArrowLeft aria-hidden="true" />
        </Button>
      </div>
      <MedicalNote />
    </div>
  );
}
