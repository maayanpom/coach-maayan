import { cn } from "@/lib/utils";

/** Small label marking sample / placeholder content that must be replaced. */
export function DemoBadge({ children = "תוכן לדוגמה", className }: { children?: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-dashed border-accent/70 bg-accent-soft/70 px-2 py-0.5 text-xs font-semibold text-accent-strong",
        className,
      )}
    >
      {children}
    </span>
  );
}
