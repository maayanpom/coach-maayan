import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "start" | "center";
  tone?: "default" | "inverted";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "start",
  tone = "default",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  const inverted = tone === "inverted";
  return (
    <div data-reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-4 inline-flex items-center gap-3 text-sm font-semibold tracking-wide",
            inverted ? "text-sage-soft" : "text-accent-strong",
          )}
        >
          <span aria-hidden="true" className={cn("h-px w-8", inverted ? "bg-sage" : "bg-accent")} />
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={cn(
          "text-[2rem] font-bold leading-[1.2] sm:text-[2.6rem]",
          inverted && "!text-cream",
        )}
      >
        {title}
      </Heading>
      {intro && (
        <div className={cn("mt-5 text-lg leading-8", inverted ? "text-cream/85" : "text-muted")}>{intro}</div>
      )}
    </div>
  );
}
