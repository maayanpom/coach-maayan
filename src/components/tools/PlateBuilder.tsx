"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type GroupKey = "vegetables" | "protein" | "carbs" | "fat";

/** Mirrors the "balanced plate" tip: half vegetables, a quarter protein, a quarter carbs, a little fat. */
const groups: { key: GroupKey; title: string; share: string; color: string; options: string[] }[] = [
  {
    key: "vegetables",
    title: "ירקות",
    share: "חצי צלחת",
    color: "#9cc58a",
    options: ["מלפפון", "עגבנייה", "חסה", "ברוקולי", "גזר", "פלפל", "קישוא", "תרד", "כרובית"],
  },
  {
    key: "protein",
    title: "חלבון",
    share: "רבע צלחת",
    color: "#e8a07f",
    options: ["נתח סלמון", "חזה עוף", "ביצים", "טונה", "הודו", "טופו", "עדשים", "חומוס", "גבינה לבנה", "קוטג'", "יוגורט", "גבינה צהובה"],
  },
  {
    key: "carbs",
    title: "פחמימה",
    share: "רבע צלחת",
    color: "#e6c97f",
    options: ["אורז מלא", "קינואה", "בטטה", "תפוח אדמה", "בורגול", "לחם מלא", "פסטה מלאה"],
  },
  {
    key: "fat",
    title: "קצת שומן טוב",
    share: "תוספת קטנה",
    color: "#c9b8e6",
    options: ["טחינה", "אבוקדו", "שמן זית", "אגוזים", "זיתים"],
  },
];

const EMPTY = "#ece5f8";

type Selection = Record<GroupKey, string[]>;
const emptySelection: Selection = { vegetables: [], protein: [], carbs: [], fat: [] };

function listFormat(items: string[]) {
  return new Intl.ListFormat("he", { type: "conjunction" }).format(items);
}

export function PlateBuilder() {
  const [selection, setSelection] = useState<Selection>(emptySelection);

  function toggle(group: GroupKey, item: string) {
    setSelection((prev) => {
      const items = prev[group];
      return { ...prev, [group]: items.includes(item) ? items.filter((x) => x !== item) : [...items, item] };
    });
  }

  const fill = (key: GroupKey) => (selection[key].length ? groups.find((g) => g.key === key)!.color : EMPTY);
  const missing = groups.filter((g) => g.key !== "fat" && selection[g.key].length === 0).map((g) => g.title);
  const chosen = groups.filter((g) => selection[g.key].length > 0);
  const summary = chosen.length
    ? `בצלחת שלכם: ${chosen.map((g) => listFormat(selection[g.key])).join(", ")}.`
    : "הצלחת עדיין ריקה. בחרו משהו מכל קבוצה.";

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-6">
        {groups.map((group) => (
          <fieldset key={group.key}>
            <legend className="mb-3 flex items-center gap-2 text-sm font-semibold text-forest-deep">
              <span aria-hidden="true" className="size-3 rounded-full" style={{ background: group.color }} />
              {group.title}
              <span className="font-normal text-muted">({group.share})</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {group.options.map((item) => {
                const active = selection[group.key].includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(group.key, item)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                      active
                        ? "border-forest bg-forest text-white"
                        : "border-line bg-white text-ink hover:border-sage",
                    )}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mx-auto w-full max-w-xs text-center lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
        <svg viewBox="0 0 220 220" role="img" aria-label={summary} className="w-full drop-shadow-sm">
          <circle cx="110" cy="110" r="106" fill="#ffffff" stroke="var(--line)" strokeWidth="2" />
          {/* Vegetables: the right half (the start side in RTL). Protein and carbs: the two left quarters. */}
          <path d="M110 18 A92 92 0 0 1 110 202 Z" fill={fill("vegetables")} className="transition-[fill] duration-500" />
          <path d="M110 110 L110 18 A92 92 0 0 0 18 110 Z" fill={fill("protein")} className="transition-[fill] duration-500" />
          <path d="M110 110 L18 110 A92 92 0 0 0 110 202 Z" fill={fill("carbs")} className="transition-[fill] duration-500" />
          <line x1="110" y1="18" x2="110" y2="202" stroke="#ffffff" strokeWidth="3" />
          <line x1="18" y1="110" x2="110" y2="110" stroke="#ffffff" strokeWidth="3" />
          <circle cx="182" cy="40" r="17" fill={fill("fat")} stroke="#ffffff" strokeWidth="3" className="transition-[fill] duration-500" />
        </svg>

        <div aria-live="polite" className="mt-6 space-y-2 text-sm leading-6">
          <p className="text-ink">{summary}</p>
          {chosen.length > 0 &&
            (missing.length ? (
              <p className="text-muted">חסר עדיין: {listFormat(missing)}.</p>
            ) : (
              <p className="font-semibold text-forest">יש כאן צלחת מאוזנת שתשביע לכמה שעות 💜</p>
            ))}
        </div>

        {chosen.length > 0 && (
          <Button type="button" variant="soft" size="sm" className="mt-4" onClick={() => setSelection(emptySelection)}>
            <RotateCcw aria-hidden="true" />
            צלחת חדשה
          </Button>
        )}
      </div>
    </div>
  );
}
