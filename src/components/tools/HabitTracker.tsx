"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { Check, Plus, RotateCcw, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { cn } from "@/lib/utils";

const MAX_HABITS = 3;
const days = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳", "ו׳", "ש׳"];
const dayNames = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const suggestions = [
  "הליכה של 30 דקות",
  "8 כוסות מים",
  "ירקות בכל ארוחה",
  "ארוחת בוקר עם חלבון",
  "אימון כוח",
  "שינה לפני 23:00",
];

type TrackerState = { habits: { name: string; done: boolean[] }[] };
const EMPTY: TrackerState = { habits: [] };

/*
 * Progress is kept only in this browser (localStorage), read through useSyncExternalStore so the
 * server render and the first client render match. If storage is unavailable (private mode,
 * blocked site data) the tracker still works for the current visit from an in-memory copy.
 */
const STORAGE_KEY = "maayan-habit-tracker-v1";
const CHANGE_EVENT = "habit-tracker-change";
let memoryCopy: string | null = null;

function readRaw() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return memoryCopy;
  }
}

function writeState(state: TrackerState) {
  const raw = JSON.stringify(state);
  memoryCopy = raw;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Storage blocked: the in-memory copy keeps this visit working.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function parse(raw: string | null): TrackerState {
  if (!raw) return EMPTY;
  try {
    const value = JSON.parse(raw) as TrackerState;
    return Array.isArray(value?.habits) ? value : EMPTY;
  } catch {
    return EMPTY;
  }
}

export function HabitTracker() {
  const id = useId();
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const state = parse(raw);
  const [custom, setCustom] = useState("");

  const names = state.habits.map((habit) => habit.name);
  const isFull = names.length >= MAX_HABITS;

  function addHabit(name: string) {
    const trimmed = name.trim().slice(0, 40);
    if (!trimmed || isFull || names.includes(trimmed)) return;
    writeState({ habits: [...state.habits, { name: trimmed, done: Array(7).fill(false) }] });
  }

  function removeHabit(name: string) {
    writeState({ habits: state.habits.filter((habit) => habit.name !== name) });
  }

  function toggleDay(name: string, day: number) {
    writeState({
      habits: state.habits.map((habit) =>
        habit.name === name ? { ...habit, done: habit.done.map((value, i) => (i === day ? !value : value)) } : habit,
      ),
    });
  }

  function newWeek() {
    writeState({ habits: state.habits.map((habit) => ({ ...habit, done: Array(7).fill(false) })) });
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="mb-3 text-sm font-semibold text-forest-deep">
          בחרו עד {MAX_HABITS} הרגלים לשבוע הקרוב{isFull && " (הרשימה מלאה)"}
        </p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => {
            const added = names.includes(suggestion);
            return (
              <button
                key={suggestion}
                type="button"
                onClick={() => (added ? removeHabit(suggestion) : addHabit(suggestion))}
                aria-pressed={added}
                disabled={!added && isFull}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-colors disabled:opacity-45",
                  added ? "border-forest bg-forest text-white" : "border-line bg-white text-ink hover:border-sage",
                )}
              >
                {added ? <Check aria-hidden="true" className="size-3.5" /> : <Plus aria-hidden="true" className="size-3.5" />}
                {suggestion}
              </button>
            );
          })}
        </div>

        <form
          className="mt-4 flex max-w-md items-end gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            addHabit(custom);
            setCustom("");
          }}
        >
          <div className="flex-1">
            <Label htmlFor={`${id}-custom`}>או הרגל משלך</Label>
            <Input
              id={`${id}-custom`}
              value={custom}
              maxLength={40}
              disabled={isFull}
              placeholder="למשל: פרי אחרי הצהריים"
              onChange={(event) => setCustom(event.target.value)}
            />
          </div>
          <Button type="submit" variant="outline" disabled={isFull || !custom.trim()}>
            הוספה
          </Button>
        </form>
      </div>

      {state.habits.length > 0 ? (
        <ul aria-label="מעקב הרגלים לשבוע הנוכחי" className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
          {state.habits.map((habit) => {
            const count = habit.done.filter(Boolean).length;
            return (
              <li key={habit.name} className="grid gap-3 p-4 md:grid-cols-[13rem_1fr_auto] md:items-center md:gap-6">
                <div className="flex items-center justify-between gap-2 md:justify-start">
                  <h3 className="font-sans text-base font-semibold">{habit.name}</h3>
                  <span className="flex items-center gap-1">
                    <span className="text-sm font-semibold text-forest md:hidden">{count}/7</span>
                    <button
                      type="button"
                      onClick={() => removeHabit(habit.name)}
                      className="grid size-8 place-items-center rounded-full text-muted hover:bg-sage-soft hover:text-ink"
                    >
                      <X aria-hidden="true" className="size-4" />
                      <span className="sr-only">הסרת {habit.name}</span>
                    </button>
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1 sm:max-w-sm">
                  {habit.done.map((done, day) => (
                    <div key={day} className="flex flex-col items-center gap-1">
                      <span aria-hidden="true" className="text-xs font-semibold text-muted">
                        {days[day]}
                      </span>
                      <button
                        type="button"
                        aria-pressed={done}
                        onClick={() => toggleDay(habit.name, day)}
                        className={cn(
                          "grid size-9 place-items-center rounded-full border-2 transition-colors",
                          done ? "border-forest bg-forest text-white" : "border-sage bg-white hover:bg-sage-soft",
                        )}
                      >
                        {done && <Check aria-hidden="true" className="size-4" strokeWidth={3} />}
                        <span className="sr-only">
                          {habit.name}, יום {dayNames[day]}
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
                <p className="hidden text-center font-semibold text-forest md:block">
                  {count}/7
                  <span className="sr-only"> ימים</span>
                </p>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="rounded-[var(--radius-card)] border border-dashed border-sage bg-white/60 p-6 text-muted">
          בחרו הרגל אחד או יותר, והטבלה של השבוע תופיע כאן.
        </p>
      )}

      {state.habits.length > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">הסימונים נשמרים רק בדפדפן הזה, ולא נשלחים לשום מקום.</p>
          <Button type="button" variant="soft" size="sm" onClick={newWeek}>
            <RotateCcw aria-hidden="true" />
            שבוע חדש
          </Button>
        </div>
      )}
    </div>
  );
}
