import { MessageCircle } from "lucide-react";

import { externalLinkProps, getCommunityUrl } from "@/lib/links";

/** Discreet mobile-only shortcut to the community. Renders nothing until the invite URL is configured. */
export function FloatingCommunityButton() {
  const url = getCommunityUrl();
  if (!url) return null;

  return (
    <a
      href={url}
      {...externalLinkProps}
      className="fixed bottom-4 end-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-forest px-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-forest-deep xl:hidden print:hidden"
    >
      <MessageCircle aria-hidden="true" className="size-5" />
      לקהילה
      <span className="sr-only">(הצטרפות לקהילת הוואטסאפ, נפתח בוואטסאפ)</span>
    </a>
  );
}
