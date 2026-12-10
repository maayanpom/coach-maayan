"use client";

import { useState } from "react";

import type { Article } from "@/content/articles";
import { cn } from "@/lib/utils";
import { ContentGrid } from "./ContentGrid";

/** Category filter for /recipes and /tips. Only categories that have content are shown. */
export function FilterableContentGrid({
  items,
  categories,
}: {
  items: Article[];
  categories: readonly string[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const available = categories.filter((category) => items.some((item) => item.category === category));
  const visible = active ? items.filter((item) => item.category === active) : items;

  const options: { label: string; value: string | null }[] = [
    { label: "הכול", value: null },
    ...available.map((category) => ({ label: category, value: category })),
  ];

  return (
    <div>
      <div role="group" aria-label="סינון לפי קטגוריה" className="mb-10 flex flex-wrap gap-2">
        {options.map((option) => {
          const pressed = active === option.value;
          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(option.value)}
              className={cn(
                "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                pressed
                  ? "border-forest bg-forest text-white"
                  : "border-line bg-white text-ink/80 hover:border-sage hover:text-forest",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        מוצגים {visible.length} פריטים
      </p>
      <ContentGrid items={visible} headingLevel="h2" />
    </div>
  );
}
