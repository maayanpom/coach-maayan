import Link from "next/link";
import { ArrowLeft, BookOpen, HeartHandshake, MessageCircle } from "lucide-react";

import { CommunityButton } from "@/components/shared/CommunityButton";
import { Button } from "@/components/ui/button";
import { HeroVideo } from "./HeroVideo";

const pillars = [
  { icon: HeartHandshake, label: "ליווי אישי", href: "#coaching" },
  { icon: MessageCircle, label: "קהילת טיפים", href: "#community" },
  { icon: BookOpen, label: "מתכונים והרגלים", href: "#recipes" },
];

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-var(--header-height))] items-center overflow-hidden bg-forest-deep md:max-h-[58rem]"
    >
      <HeroVideo />
      {/* Scrim keeps the text readable over any frame of the video. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(38,58,48,0.62)_0%,rgba(38,58,48,0.42)_45%,rgba(38,58,48,0.78)_100%)]"
      />

      <div className="container-page relative z-10 flex flex-col items-center py-20 text-center md:py-24">
        <p
          data-hero-in
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-1.5 text-sm font-medium text-cream/95"
        >
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          מעיין פאר · מאמנת לאורח חיים בריא
        </p>

        <h1
          id="hero-title"
          data-hero-in
          style={{ "--hero-delay": "120ms" } as React.CSSProperties}
          className="max-w-4xl text-[2.75rem] font-bold leading-[1.1] !text-cream sm:text-6xl lg:text-[5rem]"
        >
          בריאות שמתאימה{" "}
          <span className="relative inline-block whitespace-nowrap">
            לחיים שלכם
            <svg
              aria-hidden="true"
              viewBox="0 0 220 18"
              preserveAspectRatio="none"
              className="absolute inset-x-0 -bottom-2 h-3 w-full text-accent"
            >
              <path d="M3 13 C 50 4, 120 3, 217 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
            </svg>
          </span>
        </h1>

        <p
          data-hero-in
          style={{ "--hero-delay": "240ms" } as React.CSSProperties}
          className="mt-8 max-w-2xl text-lg leading-8 text-cream/90 sm:text-xl sm:leading-9"
        >
          ליווי אישי לבניית הרגלים בריאים ומאוזנים שמשתלבים בשגרה העמוסה, בלי דיאטות קיצוניות ובלי רגשות אשם. צעד אחרי צעד,
          בדרך שאפשר להמשיך בה גם בעוד שנה.
        </p>

        <div
          data-hero-in
          style={{ "--hero-delay": "360ms" } as React.CSSProperties}
          className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Button asChild size="lg" variant="light">
            <Link href="/#contact">
              בואו נדבר על הליווי האישי
              <ArrowLeft aria-hidden="true" />
            </Link>
          </Button>
          <CommunityButton size="lg" variant="ghostLight" fallbackHref="#community" />
        </div>

        <nav
          aria-label="במה אני עוזרת"
          data-hero-in
          style={{ "--hero-delay": "480ms" } as React.CSSProperties}
          className="mt-14 md:mt-20"
        >
          <ul className="flex flex-wrap items-center justify-center gap-1 rounded-2xl bg-cream/95 p-1.5 sm:rounded-full">
            <li className="hidden px-4 text-sm font-medium text-muted sm:block">אפשר להתחיל מ:</li>
            {pillars.map(({ icon: Icon, label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-forest-deep transition-colors hover:bg-sage-soft"
                >
                  <Icon aria-hidden="true" className="size-4 text-accent-strong" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
