import Link from "next/link";
import { Clock, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { externalLinkProps, getCommunityUrl } from "@/lib/links";
import { cn } from "@/lib/utils";

type CommunityButtonProps = {
  label?: string;
  variant?: "primary" | "outline" | "soft" | "light" | "ghostLight";
  size?: "sm" | "md" | "lg";
  /**
   * Where to send people when the invite URL isn't configured yet — usually the
   * community section, which explains the community. Without it, an honest
   * "coming soon" status is shown instead of a dead button.
   */
  fallbackHref?: string;
  className?: string;
};

export function CommunityButton({
  label = "הצטרפו לקהילת הטיפים שלי",
  variant = "outline",
  size = "md",
  fallbackHref,
  className,
}: CommunityButtonProps) {
  const url = getCommunityUrl();

  if (url) {
    return (
      <Button asChild variant={variant} size={size} className={className}>
        <a href={url} {...externalLinkProps}>
          <MessageCircle aria-hidden="true" />
          {label}
          <span className="sr-only">(נפתח בוואטסאפ)</span>
        </a>
      </Button>
    );
  }

  if (fallbackHref) {
    return (
      <Button asChild variant={variant} size={size} className={className}>
        <Link href={fallbackHref}>
          <MessageCircle aria-hidden="true" />
          {label}
        </Link>
      </Button>
    );
  }

  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-dashed border-current/40 px-5 py-3 text-sm font-semibold",
        variant === "ghostLight" || variant === "light" ? "text-cream" : "text-forest",
        className,
      )}
    >
      <Clock aria-hidden="true" className="size-4" />
      קישור ההצטרפות לקהילה יתפרסם כאן בקרוב
    </p>
  );
}
