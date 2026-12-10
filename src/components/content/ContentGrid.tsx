import type { Article } from "@/content/articles";
import { ContentCard } from "./ContentCard";

export function ContentGrid({ items, headingLevel = "h3" }: { items: Article[]; headingLevel?: "h2" | "h3" | "h4" }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((article, index) => (
        <li key={article.slug} data-reveal style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as React.CSSProperties}>
          <ContentCard article={article} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
