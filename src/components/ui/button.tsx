import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-[color,background-color,border-color,scale] duration-300 ease-out motion-safe:hover:scale-[1.04] motion-safe:active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55 aria-disabled:pointer-events-none aria-disabled:opacity-55 [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-forest text-white hover:bg-forest-deep shadow-[0_1px_0_rgba(0,0,0,0.04)]",
        outline: "border border-forest/35 text-forest bg-transparent hover:bg-forest hover:text-white hover:border-forest",
        soft: "bg-sage-soft text-forest-deep hover:bg-sage/60",
        light: "bg-cream text-forest-deep hover:bg-white",
        ghostLight: "border border-white/40 text-white hover:bg-white/10",
        link: "text-forest underline-offset-4 decoration-accent decoration-2 hover:underline px-0",
      },
      size: {
        sm: "h-10 px-4 text-sm rounded-lg",
        md: "h-12 px-6 text-[0.975rem] rounded-xl",
        lg: "h-14 px-7 text-base rounded-xl",
      },
    },
    // Text links don't grow on hover; only the underline appears.
    compoundVariants: [{ variant: "link", className: "h-auto px-0 motion-safe:hover:scale-100" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
