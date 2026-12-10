import Image from "next/image";

import { cn } from "@/lib/utils";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  intro: React.ReactNode;
  image?: { src: string; alt: string };
  /** Custom visual instead of an image (e.g. the portrait placeholder). */
  visual?: React.ReactNode;
  children?: React.ReactNode;
};

export function PageIntro({ eyebrow, title, intro, image, visual, children }: PageIntroProps) {
  const hasVisual = Boolean(image || visual);
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 end-[-12rem] size-[32rem] rounded-full bg-sage-soft/70" />
      <div
        className={cn(
          "container-page relative grid items-center gap-12 py-14 md:py-20",
          hasVisual && "lg:grid-cols-[1.2fr_0.8fr] lg:gap-16",
        )}
      >
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-accent-strong">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            {eyebrow}
          </p>
          <h1 className="text-4xl font-bold leading-[1.15] sm:text-5xl">{title}</h1>
          <div className="mt-6 text-lg leading-8 text-muted sm:text-xl sm:leading-9">{intro}</div>
          {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
        {image && (
          <div className="group/img relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden shape-arch">
            <Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 1024px) 24rem, 90vw" className="object-cover transition-transform duration-[1.2s] ease-out motion-safe:group-hover/img:scale-105" />
          </div>
        )}
        {visual && <div className="mx-auto w-full max-w-sm">{visual}</div>}
      </div>
    </section>
  );
}
