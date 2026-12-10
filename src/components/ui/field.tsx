import * as React from "react";
import { Label as LabelPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

const controlClasses =
  "w-full rounded-xl border border-line bg-white px-4 text-base text-ink placeholder:text-muted/70 transition-colors hover:border-sage focus-visible:border-forest focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sage/45 aria-invalid:border-accent-strong aria-invalid:ring-accent-soft";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input data-slot="input" className={cn(controlClasses, "h-12", className)} {...props} />;
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn(controlClasses, "min-h-32 py-3 leading-7", className)} {...props} />;
}

function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn("mb-2 block text-sm font-semibold text-forest-deep", className)}
      {...props}
    />
  );
}

export { Input, Textarea, Label };
