"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clock, GlassWater, Plus, RefreshCw, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { ANY_VEG, dinners, energyLevels, pantry, type Dinner, type Energy, type PantryGroup } from "@/content/dinners";
import { useStoredString, writeStoredString } from "@/lib/useStoredString";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { ToolResultActions } from "./ToolResultActions";

const STORAGE_KEY = "maayan-dinner-pantry-v1";
const energyRank: Record<Energy, number> = { none: 0, five: 1, fifteen: 2 };
const groupOf = new Map(pantry.flatMap(({ group, items }) => items.map((item) => [item, group] as const)));
const vegItems = pantry.find((g) => g.group === "veg")!.items;

function hasRequirement(requirement: string | string[], have: Set<string>) {
  if (requirement === ANY_VEG) return vegItems.some((veg) => have.has(veg));
  return Array.isArray(requirement) ? requirement.some((item) => have.has(item)) : have.has(requirement);
}

function describeRequirement(requirement: string | string[]) {
  if (requirement === ANY_VEG) return "ירק אחד";
  return Array.isArray(requirement) ? requirement.join(" או ") : requirement;
}

type Match = { dinner: Dinner; missing: (string | string[])[]; optionalHave: number };

function findMatches(energy: Energy, have: Set<string>) {
  const all: Match[] = dinners
    .filter((dinner) => energyRank[dinner.energy] <= energyRank[energy])
    .map((dinner) => ({
      dinner,
      missing: dinner.required.filter((requirement) => !hasRequirement(requirement, have)),
      optionalHave: dinner.optional.filter((item) => have.has(item)).length,
    }));
  const byOptional = (a: Match, b: Match) => b.optionalHave - a.optionalHave;
  return {
    full: all.filter((m) => m.missing.length === 0).sort(byOptional),
    almost: all.filter((m) => m.missing.length === 1).sort(byOptional).slice(0, 2),
  };
}

/** Which plate parts (protein / vegetables / carbs) this meal covers with what's at home. */
function plateParts(dinner: Dinner, have: Set<string>) {
  const groups = new Set<PantryGroup>();
  for (const requirement of dinner.required) {
    if (requirement === ANY_VEG) groups.add("veg");
    else for (const item of Array.isArray(requirement) ? requirement : [requirement]) groups.add(groupOf.get(item)!);
  }
  for (const item of dinner.optional) if (have.has(item)) groups.add(groupOf.get(item)!);
  return groups;
}

const plateDots: { group: PantryGroup; label: string; add: string; color: string }[] = [
  { group: "protein", label: "חלבון", add: "מקור חלבון", color: "#e8a07f" },
  { group: "veg", label: "ירקות", add: "ירק או סלט", color: "#9cc58a" },
  { group: "carb", label: "פחמימה", add: "פרוסת לחם מלא או פחמימה אחרת", color: "#e6c97f" },
];

function parseSaved(raw: string | null): string[] {
  try {
    const saved = JSON.parse(raw ?? "[]");
    return Array.isArray(saved) ? saved.filter((item) => groupOf.has(item)) : [];
  } catch {
    return [];
  }
}

function MealCard({ match, have }: { match: Match; have: Set<string> }) {
  const { dinner, missing } = match;
  const parts = plateParts(dinner, have);
  const gaps = plateDots.filter((dot) => !parts.has(dot.group));
  const time = energyLevels.find((level) => level.value === dinner.energy)!.timeLabel;
  return (
    <article className="rounded-xl bg-white p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="text-xl font-bold">{dinner.name}</h4>
        <span className="inline-flex items-center gap-1 text-sm text-muted">
          <Clock aria-hidden="true" className="size-4" />
          {time}
        </span>
      </div>
      {missing.length > 0 && (
        <p className="mt-1 text-sm font-semibold text-accent-strong">חסר רק: {describeRequirement(missing[0])}</p>
      )}
      <ol className="mt-3 space-y-1.5">
        {dinner.steps.map((step, index) => (
          <li key={step} className="flex gap-2 leading-7">
            <span aria-hidden="true" className="font-display font-bold text-forest">
              {index + 1}.
            </span>
            {step}
          </li>
        ))}
      </ol>
      <ul aria-label="מה יש בצלחת" className="mt-4 flex flex-wrap gap-3 text-sm">
        {plateDots.map((dot) => {
          const has = parts.has(dot.group);
          return (
            <li key={dot.group} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-3.5 rounded-full border-2"
                style={{ borderColor: dot.color, background: has ? dot.color : "transparent" }}
              />
              <span className={has ? "" : "text-muted"}>
                {dot.label}
                <span className="sr-only">{has ? " (יש)" : " (אין)"}</span>
              </span>
            </li>
          );
        })}
      </ul>
      {gaps.length > 0 && (
        <p className="mt-2 text-sm text-muted">אפשר להוסיף {gaps.map((gap) => gap.add).join(" ו")} ליד.</p>
      )}
    </article>
  );
}

export function DinnerGenerator() {
  const [step, setStep] = useState<"energy" | "pantry" | "result">("energy");
  const [energy, setEnergy] = useState<Energy | null>(null);
  const [page, setPage] = useState(0);
  const resultRef = useRef<HTMLHeadingElement>(null);

  // The pantry is remembered in this browser, so it doesn't need re-ticking every evening.
  const selected = parseSaved(useStoredString(STORAGE_KEY));
  const setSelected = (next: string[]) => writeStoredString(STORAGE_KEY, JSON.stringify(next));
  const have = new Set(selected);
  const hasProtein = pantry[0].items.some((item) => have.has(item));

  function toggle(item: string) {
    setSelected(selected.includes(item) ? selected.filter((x) => x !== item) : [...selected, item]);
  }

  function chooseEnergy(value: Energy) {
    setEnergy(value);
    setStep("pantry");
    trackEvent("tool_start", { tool: "dinner_generator", energy: value });
  }

  function showResults() {
    if (!hasProtein) return;
    setPage(0);
    setStep("result");
    trackEvent("tool_complete", { tool: "dinner_generator" });
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  if (step === "energy" || !energy) {
    return (
      <fieldset>
        <legend className="mb-4 text-xl font-bold">כמה כוח נשאר?</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {energyLevels.map((level) => (
            <button
              key={level.value}
              type="button"
              onClick={() => chooseEnergy(level.value)}
              className="min-h-11 rounded-[var(--radius-card)] border-2 border-line bg-white p-5 text-start transition-colors hover:border-forest"
            >
              <span className="block text-xl font-bold text-forest-deep">{level.title}</span>
              <span className="mt-1 block text-muted">{level.detail}</span>
            </button>
          ))}
        </div>
      </fieldset>
    );
  }

  const energyLevel = energyLevels.find((level) => level.value === energy)!;

  if (step === "pantry") {
    return (
      <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
        <Button type="button" variant="link" onClick={() => setStep("energy")}>
          <ArrowRight aria-hidden="true" />
          {energyLevel.title} (לשנות)
        </Button>
        <h3 className="mt-3 text-xl font-bold">מה יש בבית?</h3>
        <p className="mt-1 text-sm text-muted">סמנו את מה שיש. צריך לפחות מקור חלבון אחד.</p>
        <div className="mt-5 space-y-5">
          {pantry.map((group) => (
            <fieldset key={group.group}>
              <legend className="mb-2 text-sm font-semibold text-forest-deep">{group.title}</legend>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const on = have.has(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(item)}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors",
                        on ? "border-forest bg-forest text-white" : "border-line bg-white hover:border-sage",
                      )}
                    >
                      {on ? <Check aria-hidden="true" className="size-3.5" /> : <Plus aria-hidden="true" className="size-3.5" />}
                      {item}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Button type="button" variant="link" onClick={() => setSelected([])} disabled={selected.length === 0}>
            <X aria-hidden="true" />
            ניקוי
          </Button>
          <Button type="button" onClick={showResults} disabled={!hasProtein}>
            ממשיכים
            <ArrowLeft aria-hidden="true" />
          </Button>
        </div>
        <p className="mt-4 text-xs text-muted">מה שסימנתם נשמר רק בדפדפן הזה, כדי שלא תצטרכו לסמן מחדש בכל ערב.</p>
      </div>
    );
  }

  const { full, almost } = findMatches(energy, have);
  const pages = Math.max(1, Math.ceil(full.length / 3));
  const shown = full.slice((page % pages) * 3, (page % pages) * 3 + 3);

  return (
    <div className="rounded-[var(--radius-card)] bg-sage-soft p-6 sm:p-8">
      <Button type="button" variant="link" onClick={() => setStep("pantry")}>
        <ArrowRight aria-hidden="true" />
        לשנות מה יש בבית
      </Button>
      <h3 ref={resultRef} tabIndex={-1} className="mt-3 text-2xl font-bold outline-none">
        {full.length > 0 ? "מה אפשר להכין עכשיו" : "אין כאן ארוחה מלאה, אבל אפשר לבנות צלחת מהבית"}
      </h3>

      {full.length > 0 ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {shown.map((match) => (
            <MealCard key={match.dinner.name} match={match} have={have} />
          ))}
        </div>
      ) : (
        <p className="mt-3 leading-7">
          <Link href="#plate" className="font-semibold text-forest underline decoration-accent decoration-2 underline-offset-4">
            לבונה הצלחת המאוזנת
          </Link>
        </p>
      )}
      {full.length > 3 && (
        <Button type="button" variant="outline" className="mt-4" onClick={() => setPage(page + 1)}>
          <RefreshCw aria-hidden="true" />
          עוד רעיון
        </Button>
      )}

      {almost.length > 0 && (
        <div className="mt-8">
          <h4 className="text-lg font-bold">כמעט: חסר רק דבר אחד</h4>
          <div className="mt-3 grid gap-4 lg:grid-cols-2">
            {almost.map((match) => (
              <MealCard key={match.dinner.name} match={match} have={have} />
            ))}
          </div>
        </div>
      )}

      {energy === "none" && (
        <div className="mt-8 flex gap-4 rounded-xl border-2 border-forest/15 bg-white p-5">
          <GlassWater aria-hidden="true" className="mt-1 size-6 shrink-0 text-forest" />
          <div>
            <h4 className="text-lg font-bold">ערב בלי כוח בכלל? ארוחה בכוס</h4>
            <p className="mt-1 leading-7">
              בערבים כאלה אני מכינה וויק-שייק: ארוחה בכוס, בלי בישול ובלי כלים.{" "}
              <Link href="/#recommendations" className="font-semibold text-forest underline underline-offset-4">
                פרטים על המוצר
              </Link>
            </p>
            <p className="mt-2 text-xs leading-5 text-muted">{siteConfig.affiliate.disclosure}</p>
          </div>
        </div>
      )}

      <ToolResultActions
        tool="dinner_generator"
        tip={{ href: "/tips/evening-test", title: "איך עוברים את \"מבחן הערב\"" }}
        share={
          full.length > 0
            ? {
                label: "שלחו לי את הרעיון לוואטסאפ",
                lines: [`מה אוכלים הערב: ${shown[0].dinner.name}`, ...shown[0].dinner.steps.map((s, i) => `${i + 1}. ${s}`)],
              }
            : undefined
        }
      />
    </div>
  );
}
