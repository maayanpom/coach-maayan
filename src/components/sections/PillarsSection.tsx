import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { pillars } from "@/content/pillars";

/**
 * Expanding image cards. On wide screens with a mouse, the hovered (or keyboard-focused)
 * card grows and its description slides up. On touch screens and phones the cards stack
 * and the description is always visible.
 */
export function PillarsSection() {
  return (
    <section aria-labelledby="pillars-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="pillars-title"
          eyebrow="במה אני יכולה לעזור"
          title="שלוש דרכים להתחיל, בקצב שלכם"
          align="center"
          className="mb-12"
        />

        {/* data-reveal sits on the row, since it sets `transition` and the cards animate flex-grow */}
        <ul data-reveal className="flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
          {pillars.map((pillar) => (
            <li
              key={pillar.href}
              className="group/pillar relative min-h-[24rem] overflow-hidden rounded-[1.75rem] bg-forest-deep transition-[flex-grow] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] lg:min-h-0 lg:flex-1 can-hover:lg:hover:flex-[1.7] can-hover:lg:focus-within:flex-[1.7]"
            >
              <Image
                src={pillar.image}
                alt={pillar.imageAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-out motion-safe:group-hover/pillar:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(38,58,48,0.05)_25%,rgba(38,58,48,0.85)_100%)] transition-colors duration-700 group-hover/pillar:bg-forest-deep/30"
              />
              <Link
                href={pillar.href}
                className="absolute inset-0 flex flex-col justify-end p-7 text-cream focus-visible:outline-offset-[-6px] sm:p-8"
              >
                <span className="text-xs font-semibold tracking-wide text-sage-soft">{pillar.eyebrow}</span>
                <h3 className="mt-2 max-w-sm text-2xl font-bold leading-snug !text-cream sm:text-[1.7rem]">{pillar.title}</h3>
                {/* grid-rows 0fr→1fr animates the height of the revealed text without measuring it */}
                <span className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out can-hover:lg:grid-rows-[0fr] can-hover:lg:group-hover/pillar:grid-rows-[1fr] can-hover:lg:group-focus-within/pillar:grid-rows-[1fr]">
                  <span className="overflow-hidden">
                    <span className="block max-w-sm pt-3 leading-7 text-cream/90 transition-[opacity,transform] duration-500 can-hover:lg:translate-y-4 can-hover:lg:opacity-0 can-hover:lg:group-hover/pillar:translate-y-0 can-hover:lg:group-hover/pillar:opacity-100 can-hover:lg:group-focus-within/pillar:translate-y-0 can-hover:lg:group-focus-within/pillar:opacity-100">
                      {pillar.description}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cream underline-offset-4 group-hover/pillar:underline">
                      {pillar.cta}
                      <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover/pillar:-translate-x-1" />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
