import Image from "next/image";
import { ChefHat, Lightbulb } from "lucide-react";

import type { Article } from "@/content/articles";
import { cn } from "@/lib/utils";

/**
 * Fills its (relative, sized) parent with the article photo, or with a soft
 * decorative placeholder when no photo has been added yet.
 */
export function ArticleImage({
  article,
  sizes,
  preload = false,
  className,
}: {
  article: Article;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  if (article.image) {
    return (
      <Image
        src={article.image}
        alt={article.imageAlt ?? ""}
        fill
        preload={preload}
        sizes={sizes}
        className={cn("object-cover", className)}
      />
    );
  }

  const Icon = article.type === "recipe" ? ChefHat : Lightbulb;
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_25%,var(--color-sage)_0%,transparent_55%),radial-gradient(circle_at_75%_80%,var(--color-sage)_0%,transparent_50%)] bg-sage-soft"
    >
      <span className="grid size-20 place-items-center rounded-full bg-white/70 text-forest shadow-sm">
        <Icon className="size-9" strokeWidth={1.5} />
      </span>
    </div>
  );
}
