import { Quote } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { testimonials } from "@/content/testimonials";

/**
 * Shows only real testimonials. While none have been added (all entries are
 * placeholders), the whole section is hidden instead of showing empty slots.
 */
export function TestimonialSection() {
  const real = testimonials.filter((t) => !t.isPlaceholder && t.quote.trim());
  if (real.length === 0) return null;

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="testimonials-title"
          eyebrow="מהשטח"
          title="מה אומרים על הליווי"
          align="center"
          className="mb-14"
        />

        <ul className="grid gap-6 md:grid-cols-3">
          {real.map((testimonial) => (
            <li key={testimonial.id} data-reveal>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-7">
                <Quote aria-hidden="true" className="size-8 -scale-x-100 text-accent" />
                <blockquote className="mt-5 flex-1 font-display text-lg leading-8 text-ink">{testimonial.quote}</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-semibold text-forest-deep">{testimonial.name || "מתאמנת בליווי האישי"}</span>
                  {testimonial.context && <span className="block text-muted">{testimonial.context}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
