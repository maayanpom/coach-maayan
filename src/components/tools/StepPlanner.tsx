"use client";

import { useId, useState } from "react";
import { Footprints } from "lucide-react";

import { Input, Label } from "@/components/ui/field";

const MIN_STEPS = 500;
const MAX_STEPS = 30000;
const increments = [500, 1000, 1500] as const;

const formatSteps = (value: number) => value.toLocaleString("he-IL");

/** Builds a gradual weekly plan from today's average daily steps to a goal. */
export function StepPlanner() {
  const id = useId();
  const [current, setCurrent] = useState("6000");
  const [target, setTarget] = useState("10000");
  const [increment, setIncrement] = useState<(typeof increments)[number]>(1000);

  const currentValue = Number(current);
  const targetValue = Number(target);
  let error = "";
  if (!current || !Number.isFinite(currentValue) || currentValue < MIN_STEPS || currentValue > MAX_STEPS)
    error = `כמה צעדים ביום בממוצע היום? מספר בין ${formatSteps(MIN_STEPS)} ל-${formatSteps(MAX_STEPS)}`;
  else if (!target || !Number.isFinite(targetValue) || targetValue > MAX_STEPS)
    error = `היעד צריך להיות מספר עד ${formatSteps(MAX_STEPS)}`;
  else if (targetValue <= currentValue) error = "היעד צריך להיות גבוה מהממוצע של היום. כבר שם? מעולה!";

  const plan: number[] = [];
  if (!error) {
    for (let steps = currentValue + increment; ; steps += increment) {
      plan.push(Math.min(steps, targetValue));
      if (steps >= targetValue) break;
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-5">
        <div>
          <Label htmlFor={`${id}-current`}>כמה צעדים ביום אני עושה היום, בממוצע?</Label>
          <Input
            id={`${id}-current`}
            type="number"
            inputMode="numeric"
            min={MIN_STEPS}
            max={MAX_STEPS}
            step={100}
            value={current}
            onChange={(event) => setCurrent(event.target.value)}
            aria-describedby={`${id}-current-hint`}
          />
          <p id={`${id}-current-hint`} className="mt-2 text-sm text-muted">
            אפשר לבדוק בשעון חכם או באפליקציית הבריאות בטלפון.
          </p>
        </div>
        <div>
          <Label htmlFor={`${id}-target`}>היעד שלי</Label>
          <Input
            id={`${id}-target`}
            type="number"
            inputMode="numeric"
            min={MIN_STEPS}
            max={MAX_STEPS}
            step={500}
            value={target}
            onChange={(event) => setTarget(event.target.value)}
          />
        </div>
        <fieldset>
          <legend className="mb-2 block text-sm font-semibold text-forest-deep">בכמה להעלות כל שבוע?</legend>
          <div className="flex flex-wrap gap-2">
            {increments.map((value) => (
              <label
                key={value}
                className="cursor-pointer rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold transition-colors hover:border-sage has-checked:border-forest has-checked:bg-forest has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-sage/45"
              >
                <input
                  type="radio"
                  name={`${id}-increment`}
                  value={value}
                  checked={increment === value}
                  onChange={() => setIncrement(value)}
                  className="sr-only"
                />
                {formatSteps(value)}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className="rounded-[var(--radius-card)] bg-sage-soft p-6">
        {error ? (
          <p className="text-muted">{error}</p>
        ) : (
          <>
            <p className="font-semibold text-forest-deep">
              התוכנית שלך: {plan.length === 1 ? "שבוע אחד" : `${plan.length} שבועות`} עד{" "}
              {formatSteps(targetValue)} צעדים ביום
            </p>
            <ol className="mt-4 grid gap-2 sm:grid-cols-2">
              {plan.map((steps, index) => (
                <li key={index} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
                  <Footprints aria-hidden="true" className="size-5 shrink-0 text-accent-strong" />
                  <span>
                    <span className="text-sm text-muted">שבוע {index + 1}: </span>
                    <strong className="font-semibold">{formatSteps(steps)}</strong> צעדים ביום
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-6 text-muted">
              אלף צעדים הם בערך עשר דקות של הליכה רגילה. שבוע קשה? נשארים על אותו יעד עוד שבוע, וזה בסדר גמור.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
