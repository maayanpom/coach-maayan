"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, GlassWater } from "lucide-react";

import { Input, Label } from "@/components/ui/field";
import { useStoredString, writeStoredString } from "@/lib/useStoredString";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { OptionButton, ToolResultActions } from "./ToolResultActions";

/*
 * Estimate: 30 ml per kg of body weight (a common rule of thumb), plus activity and heat,
 * kept between 1.5 and 3.5 litres. For comparison, EFSA's adequate intake for adults is about
 * 1.6 l (women) / 2.0 l (men) a day from drinks, on top of the water in food.
 */
const ML_PER_KG = 30;
const MIN_ML = 1500;
const MAX_ML = 3500;
const CUP_ML = 250;
const HEAT_ML = 500;
const MIN_WEIGHT = 40;
const MAX_WEIGHT = 150;

const activities = [
  { value: 0, label: "אין" },
  { value: 250, label: "עד 30 דק'" },
  { value: 500, label: "30–60 דק'" },
  { value: 750, label: "יותר משעה" },
] as const;

const toTime = (minutes: number) => {
  const m = ((minutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};
const halfHours = (from: number, to: number) => {
  const list: number[] = [];
  for (let m = from; m <= to; m += 30) list.push(m);
  return list;
};
const wakeOptions = halfHours(5 * 60, 11 * 60);
const sleepOptions = halfHours(20 * 60, 26 * 60); // 20:00 to 02:00 (next day)

export function waterTargetMl(weight: number, activityMl: number, hot: boolean) {
  const raw = weight * ML_PER_KG + activityMl + (hot ? HEAT_ML : 0);
  return Math.min(MAX_ML, Math.max(MIN_ML, raw));
}

type Cup = { at: number | null; label: string };

/** Cups across the day: on waking, before each meal, after a workout, the rest spread evenly; none in the last hour before sleep. */
function buildSchedule(cups: number, wake: number, sleep: number, workout: boolean): Cup[] {
  const last = sleep - 60;
  const anchors: Cup[] = [
    { at: wake, label: "כוס בקימה" },
    { at: wake + 60, label: "לפני ארוחת הבוקר" },
    { at: wake + 6 * 60, label: "לפני ארוחת הצהריים" },
    { at: Math.min(wake + 12 * 60, last), label: "לפני ארוחת הערב" },
  ].filter((cup) => cup.at! <= last);
  const extra: Cup[] = workout ? [{ at: null, label: "אחרי האימון" }] : [];
  const free = Math.max(0, cups - anchors.length - extra.length);

  const times = anchors.map((cup) => cup.at!);
  const filled: number[] = [];
  for (let i = 0; i < free; i++) {
    const points = [...times, ...filled, last].sort((a, b) => a - b);
    let best = 0;
    for (let j = 1; j < points.length; j++) if (points[j] - points[j - 1] > points[best + 1] - points[best]) best = j - 1;
    const mid = Math.round((points[best] + points[best + 1]) / 2 / 15) * 15;
    filled.push(mid);
  }
  const between: Cup[] = filled.map((at) => ({ at, label: "כוס מים" }));
  return [...anchors, ...between].sort((a, b) => a.at! - b.at!).concat(extra);
}

const STORAGE_KEY = "maayan-water-v1";
const todayKey = () => new Date().toLocaleDateString("en-CA");

function parseDone(raw: string | null): number[] {
  try {
    const saved = JSON.parse(raw ?? "null");
    return saved?.date === todayKey() && Array.isArray(saved.done) ? saved.done : [];
  } catch {
    return [];
  }
}

export function WaterCalculator() {
  const id = useId();
  const [weight, setWeight] = useState("");
  const [activity, setActivity] = useState<number>(0);
  const [hot, setHot] = useState(false);
  const [wake, setWake] = useState(7 * 60);
  const [sleep, setSleep] = useState(23 * 60);
  // Ticked cups are kept in this browser only, and start fresh every day.
  const done = parseDone(useStoredString(STORAGE_KEY));
  const started = useRef(false);
  const completed = useRef(false);

  function toggleCup(index: number) {
    const next = done.includes(index) ? done.filter((i) => i !== index) : [...done, index];
    writeStoredString(STORAGE_KEY, JSON.stringify({ date: todayKey(), done: next }));
  }

  const weightValue = Number(weight);
  const weightValid = weight !== "" && weightValue >= MIN_WEIGHT && weightValue <= MAX_WEIGHT;
  const target = weightValid ? waterTargetMl(weightValue, activity, hot) : 0;
  const cups = Math.ceil(target / CUP_ML);
  const schedule = weightValid ? buildSchedule(cups, wake, sleep, activity > 0) : [];

  useEffect(() => {
    if (weightValid && !completed.current) {
      completed.current = true;
      trackEvent("tool_complete", { tool: "water_calculator" });
    }
  }, [weightValid]);

  function markStarted() {
    if (started.current) return;
    started.current = true;
    trackEvent("tool_start", { tool: "water_calculator" });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-6">
        <div>
          <Label htmlFor={`${id}-weight`}>משקל (ק&quot;ג)</Label>
          <Input
            id={`${id}-weight`}
            type="number"
            inputMode="numeric"
            min={MIN_WEIGHT}
            max={MAX_WEIGHT}
            value={weight}
            onChange={(event) => {
              markStarted();
              setWeight(event.target.value);
            }}
            aria-describedby={`${id}-weight-hint`}
          />
          <p id={`${id}-weight-hint`} className="mt-2 text-sm text-muted">
            מספר בין {MIN_WEIGHT} ל-{MAX_WEIGHT}. המספר לא נשמר ולא נשלח לשום מקום.
          </p>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-forest-deep">פעילות גופנית היום</legend>
          <div role="radiogroup" aria-label="פעילות גופנית היום" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {activities.map((option) => (
              <OptionButton key={option.value} selected={activity === option.value} onClick={() => setActivity(option.value)}>
                {option.label}
              </OptionButton>
            ))}
          </div>
        </fieldset>

        <label className="flex min-h-11 cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={hot}
            onChange={(event) => setHot(event.target.checked)}
            className="size-5 accent-[var(--color-forest)]"
          />
          <span className="font-semibold text-forest-deep">יום חם או שהייה בחוץ</span>
        </label>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor={`${id}-wake`}>שעת קימה</Label>
            <select
              id={`${id}-wake`}
              value={wake}
              onChange={(event) => setWake(Number(event.target.value))}
              className="h-12 w-full rounded-xl border border-line bg-white px-3 text-base"
            >
              {wakeOptions.map((m) => (
                <option key={m} value={m}>
                  {toTime(m)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label htmlFor={`${id}-sleep`}>שעת שינה</Label>
            <select
              id={`${id}-sleep`}
              value={sleep}
              onChange={(event) => setSleep(Number(event.target.value))}
              className="h-12 w-full rounded-xl border border-line bg-white px-3 text-base"
            >
              {sleepOptions.map((m) => (
                <option key={m} value={m}>
                  {toTime(m)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div aria-live="polite" className="rounded-[var(--radius-card)] bg-sage-soft p-6">
        {!weightValid ? (
          <p className="text-muted">
            {weight === "" ? "הכניסו משקל, ותקבלו יעד יומי ולוח שתייה." : `המשקל צריך להיות מספר בין ${MIN_WEIGHT} ל-${MAX_WEIGHT}.`}
          </p>
        ) : (
          <>
            <p className="text-3xl font-bold text-forest-deep">
              בערך {cups} כוסות ביום
            </p>
            <p className="mt-1 text-muted">
              (כ-{(target / 1000).toLocaleString("he-IL", { maximumFractionDigits: 1 })} ליטר, {target.toLocaleString("he-IL")} מ&quot;ל)
            </p>

            <p className="mt-5 font-semibold">לוח השתייה שלי</p>
            <p className="text-sm text-muted">לחצו על כוס כדי לסמן שנשתתה. הסימונים מתאפסים כל יום.</p>
            <ol className="mt-3 space-y-2">
              {schedule.map((cup, index) => {
                const drunk = done.includes(index);
                return (
                  <li key={index}>
                    <button
                      type="button"
                      aria-pressed={drunk}
                      onClick={() => toggleCup(index)}
                      className={cn(
                        "flex min-h-11 w-full items-center gap-3 rounded-xl px-4 py-2 text-start transition-colors",
                        drunk ? "bg-forest text-white" : "bg-white hover:bg-white/70",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "grid size-8 shrink-0 place-items-center rounded-full",
                          drunk ? "bg-white/20" : "bg-sage-soft text-forest",
                        )}
                      >
                        {drunk ? <Check className="size-4" strokeWidth={3} /> : <GlassWater className="size-4" />}
                      </span>
                      <span className="w-14 shrink-0 font-semibold tabular-nums" dir="ltr">
                        {cup.at === null ? "" : toTime(cup.at)}
                      </span>
                      <span>{cup.label}</span>
                      {drunk && <span className="sr-only"> (נשתתה)</span>}
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-3 text-sm font-semibold text-forest-deep">
              סימנתם {done.filter((i) => i < schedule.length).length} מתוך {schedule.length}
            </p>

            <p className="mt-5 leading-7">בקבוק בהישג יד עושה את רוב העבודה.</p>
            <ToolResultActions
              tool="water_calculator"
              tip={{ href: "/tips/water-before-meals", title: "כוס מים לפני כל ארוחה", lead: "עוד רעיון:" }}
              share={{
                label: "שלחו לי את הלוח לוואטסאפ",
                lines: [
                  `לוח השתייה שלי: בערך ${cups} כוסות ביום`,
                  ...schedule.map((cup) => (cup.at === null ? `• ${cup.label}` : `• ${toTime(cup.at)} ${cup.label}`)),
                ],
              }}
            />

            <div className="mt-6 space-y-2 border-t border-line pt-4 text-xs leading-5 text-muted">
              <p>זו הערכה כללית. חלק מהנוזלים מגיעים גם מאוכל, מתה ומקפה.</p>
              <p>
                במצבים רפואיים כמו מחלת כליות או לב, כשיש הגבלת שתייה מרופא, בהריון ובהנקה, היעד צריך להיקבע עם הרופא או
                הרופאה.
              </p>
              <p>
                החישוב מבוסס על כלל אצבע מקובל של כ-30 מ&quot;ל לכל ק&quot;ג, עם תוספת לפעילות ולחום, ובין 1.5 ל-3.5 ליטר.
                לשם השוואה, הרשות האירופית לבטיחות מזון (EFSA) ממליצה למבוגרים על כ-1.6 ליטר שתייה ביום לנשים וכ-2 ליטר
                לגברים, בנוסף למים שמגיעים מהאוכל.{" "}
                <a
                  href="https://www.efsa.europa.eu/en/efsajournal/pub/1459"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                >
                  המקור
                </a>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
