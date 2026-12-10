"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { OptionButton, ToolResultActions } from "./ToolResultActions";

type LastMeal = "lt1" | "h1to3" | "h3to4" | "gt4" | "unknown";
type MealPart = "protein" | "veg" | "wholecarb" | "sweet" | "drink";
type Feeling = "hungry" | "craving" | "tired" | "bored" | "there";

const lastMealOptions: { value: LastMeal; label: string }[] = [
  { value: "lt1", label: "פחות משעה" },
  { value: "h1to3", label: "1–3 שעות" },
  { value: "h3to4", label: "3–4 שעות" },
  { value: "gt4", label: "יותר מ-4 שעות" },
  { value: "unknown", label: "לא זוכרים" },
];
const mealPartOptions: { value: MealPart; label: string }[] = [
  { value: "protein", label: "חלבון (ביצה, עוף, טונה, קוטג', יוגורט, קטניות)" },
  { value: "veg", label: "ירקות" },
  { value: "wholecarb", label: "פחמימה מלאה (לחם מלא, אורז מלא, שיבולת שועל)" },
  { value: "sweet", label: "משהו מתוק או מאפה" },
  { value: "drink", label: "רק קפה או שתייה" },
];
const feelingOptions: { value: Feeling; label: string }[] = [
  { value: "hungry", label: "רעב בבטן" },
  { value: "craving", label: "חשק למשהו מסוים" },
  { value: "tired", label: "עייפות" },
  { value: "bored", label: "שעמום או לחץ" },
  { value: "there", label: "סתם, כי זה שם" },
];

const snackIdeas = [
  "יוגורט עם פרי",
  "פריכית עם קוטג' או טחינה",
  "חופן אגוזים",
  "ביצה קשה",
  "ירקות עם חומוס",
  "פרי עם כמה שקדים",
];

type Result = {
  rule: number;
  title: string;
  text: string;
  suggestion: string;
  tip: { href: string; title: string };
};

const cravingsTip = { href: "/tips/sweet-cravings-start-earlier", title: "החשק למתוק מתחיל הרבה לפני השוקולד" };

/** Rules are checked top to bottom; the first that matches decides (as in the spec). */
function decide(lastMeal: LastMeal, parts: MealPart[], feeling: Feeling): Result {
  const hadProtein = parts.includes("protein");
  if (lastMeal === "gt4" || lastMeal === "unknown")
    return {
      rule: 1,
      title: "הגוף פשוט רעב",
      text: "עבר זמן מאז הארוחה האחרונה, וכשהגוף צריך אנרגיה הוא מבקש אותה. זה לא עניין של כוח רצון, זה צורך.",
      suggestion: "לאכול עכשיו ארוחה קטנה או נשנוש עם חלבון.",
      tip: cravingsTip,
    };
  if ((lastMeal === "h1to3" || lastMeal === "h3to4") && !hadProtein)
    return {
      rule: 2,
      title: "הדלק נשרף מהר",
      text: "ארוחה בלי חלבון מתעכלת מהר, ואז הגוף מחפש עוד אנרגיה זמינה. זה בדרך כלל הרגע שבו מגיע החשק למתוק.",
      suggestion: "נשנוש עם חלבון וסיבים, למשל יוגורט עם פרי או פריכית עם קוטג'. ובפעם הבאה: חלבון בארוחה.",
      tip: cravingsTip,
    };
  if (feeling === "tired")
    return {
      rule: 3,
      title: "עייפות שמתחפשת לרעב",
      text: "כשהגוף עייף, הוא מחפש דרך מהירה להתעורר, ולפעמים זה מרגיש כמו רעב.",
      suggestion: "כוס מים, 5 דקות תנועה או אוויר. אם אחרי זה עדיין רעבים, אוכלים.",
      tip: { href: "/tips/move-after-meals", title: "10 דקות של תנועה אחרי הארוחה" },
    };
  if (feeling === "bored")
    return {
      rule: 4,
      title: "הרגש מבקש משהו",
      text: "אוכל הוא דרך מהירה להרגיע או למלא זמן, וזה אנושי לגמרי. לפעמים מה שבאמת מבוקש הוא הפסקה.",
      suggestion: "לעצור ל-5 דקות ולעשות משהו אחר: שיר, הודעה לחברה, הליכה קצרה. אם עדיין בא, אוכלים בישיבה ובהנאה.",
      tip: { href: "/tips/cravings-campfire", title: "חשקים ומדורה: למה \"פתאום חייבים\" משהו מתוק" },
    };
  if (feeling === "there")
    return {
      rule: 5,
      title: "חוק הזמינות",
      text: "מה שנמצא מול העיניים הוא מה שנאכל. זה לא חולשה, ככה כולנו בנויים.",
      suggestion: "להעביר את הממתק מהעין, ולשים במקומו משהו טוב ונגיש.",
      tip: { href: "/tips/availability-rule-emergency-snacks", title: "חוק הזמינות: ערכת חירום בתיק" },
    };
  const balanced = hadProtein && (parts.includes("veg") || parts.includes("wholecarb"));
  if (feeling === "craving" && balanced && (lastMeal === "lt1" || lastMeal === "h1to3"))
    return {
      rule: 6,
      title: "זה חשק, וזה בסדר",
      text: "אכלתם ארוחה מאוזנת לא מזמן, אז הגוף לא בחסר. מתחשק משהו טעים, וזה חלק רגיל מהחיים.",
      suggestion: "לקחת מנה אחת לצלחת, לשבת וליהנות ממנה בלי אשמה.",
      tip: cravingsTip,
    };
  return {
    rule: 7,
    title: "הקשבה לגוף",
    text: "לא תמיד ברור אם זה רעב או חשק, ובשביל זה בדיוק יש את הרגע הזה.",
    suggestion: "אם יש רעב בבטן, אוכלים משהו עם חלבון. אם לא, כוס מים ובודקים שוב בעוד רבע שעה.",
    tip: cravingsTip,
  };
}

function timeOfDayNote(hour: number) {
  if (hour >= 15 && hour < 18) return "בשעות אחר הצהריים זה קורה להרבה אנשים.";
  if (hour >= 20 || hour < 2) return "בערב, אחרי יום ארוך, זה קורה להרבה אנשים.";
  return "";
}

const QUESTIONS = 3;

function SafetyNote() {
  return (
    <p className="mt-6 border-t border-line pt-4 text-xs leading-5 text-muted">
      אם אכילה וחשקים מרגישים לכם לעיתים קרובות מחוץ לשליטה, כדאי לדבר עם דיאטן או דיאטנית קלינית או עם איש או אשת
      מקצוע.
    </p>
  );
}

export function SnackChecker() {
  const [step, setStep] = useState(0);
  const [lastMeal, setLastMeal] = useState<LastMeal | null>(null);
  const [parts, setParts] = useState<MealPart[]>([]);
  const [feeling, setFeeling] = useState<Feeling | null>(null);
  const [result, setResult] = useState<(Result & { note: string }) | null>(null);
  const started = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  function markStarted() {
    if (started.current) return;
    started.current = true;
    trackEvent("tool_start", { tool: "snack_checker" });
  }

  const canContinue = [lastMeal !== null, parts.length > 0, feeling !== null][step];

  function next() {
    if (!canContinue) return;
    if (step < QUESTIONS - 1) {
      setStep(step + 1);
      return;
    }
    const decided = decide(lastMeal!, parts, feeling!);
    setResult({ ...decided, note: timeOfDayNote(new Date().getHours()) });
    trackEvent("tool_complete", { tool: "snack_checker", rule: decided.rule });
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function restart() {
    setStep(0);
    setLastMeal(null);
    setParts([]);
    setFeeling(null);
    setResult(null);
  }

  if (result) {
    const ideas = [0, 1, 2].map((i) => snackIdeas[(result.rule + i * 2) % snackIdeas.length]);
    return (
      <div className="rounded-[var(--radius-card)] bg-sage-soft p-6 sm:p-8">
        <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none">
          {result.title}
        </h3>
        <p className="mt-3 max-w-2xl text-lg leading-8">
          {result.text} {result.note}
        </p>
        <div className="mt-5 rounded-xl border-2 border-forest/20 bg-white p-5">
          <p className="text-sm font-semibold text-accent-strong">מה אפשר לעשות עכשיו</p>
          <p className="mt-1 text-lg font-semibold leading-8 text-forest-deep">{result.suggestion}</p>
        </div>
        <div className="mt-5">
          <p className="font-semibold">רעיונות לנשנוש מתאים:</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {ideas.map((idea) => (
              <li key={idea} className="rounded-full bg-white px-3.5 py-1.5 text-sm">
                {idea}
              </li>
            ))}
          </ul>
        </div>
        {result.rule !== 1 && <p className="mt-5 font-semibold text-forest-deep">ואם עדיין בא לכם, זה בסדר גמור לאכול.</p>}
        <ToolResultActions
          tool="snack_checker"
          tip={result.tip}
          coaching
          share={{
            label: "שלחו לי בוואטסאפ",
            lines: [`בודק הנשנוש: ${result.title}`, result.suggestion, "", "ואם עדיין בא לי, זה בסדר גמור לאכול."],
          }}
        >
          <Button type="button" variant="outline" onClick={restart}>
            <RotateCcw aria-hidden="true" />
            לבדוק שוב
          </Button>
        </ToolResultActions>
        <SafetyNote />
      </div>
    );
  }

  const questions = [
    { title: "מתי אכלתם בפעם האחרונה?", hint: "בחרו תשובה אחת" },
    { title: "מה היה בארוחה האחרונה?", hint: "אפשר לבחור כמה" },
    { title: "מה הכי מתאר את מה שאתם מרגישים עכשיו?", hint: "בחרו תשובה אחת" },
  ];
  const q = questions[step];

  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4 text-sm text-muted">
        <span>
          שאלה {step + 1} מתוך {QUESTIONS}
        </span>
        <div
          role="progressbar"
          aria-label="התקדמות"
          aria-valuemin={1}
          aria-valuemax={QUESTIONS}
          aria-valuenow={step + 1}
          className="h-2 w-32 overflow-hidden rounded-full bg-sage-soft"
        >
          <div className="h-full rounded-full bg-forest transition-[width]" style={{ width: `${((step + 1) / QUESTIONS) * 100}%` }} />
        </div>
      </div>
      <fieldset className="mt-5">
        <legend className="text-xl font-bold">{q.title}</legend>
        <p className="mt-1 text-sm text-muted">{q.hint}</p>
        <div role={step === 1 ? "group" : "radiogroup"} aria-label={q.title} className="mt-4 grid gap-2 sm:grid-cols-2">
          {step === 0 &&
            lastMealOptions.map((option) => (
              <OptionButton
                key={option.value}
                selected={lastMeal === option.value}
                onClick={() => {
                  markStarted();
                  setLastMeal(option.value);
                }}
              >
                {option.label}
              </OptionButton>
            ))}
          {step === 1 &&
            mealPartOptions.map((option) => (
              <OptionButton
                key={option.value}
                role="checkbox"
                selected={parts.includes(option.value)}
                onClick={() =>
                  setParts((prev) =>
                    prev.includes(option.value) ? prev.filter((p) => p !== option.value) : [...prev, option.value],
                  )
                }
              >
                {option.label}
              </OptionButton>
            ))}
          {step === 2 &&
            feelingOptions.map((option) => (
              <OptionButton key={option.value} selected={feeling === option.value} onClick={() => setFeeling(option.value)}>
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
        <Button type="button" onClick={next} disabled={!canContinue}>
          {step < QUESTIONS - 1 ? "הבא" : "מה התשובה?"}
          <ArrowLeft aria-hidden="true" />
        </Button>
      </div>
      <SafetyNote />
    </div>
  );
}
