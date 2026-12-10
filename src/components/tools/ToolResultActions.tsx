"use client";

import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";

import { CommunityButton } from "@/components/shared/CommunityButton";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { whatsAppShareUrl } from "@/lib/share";

type ToolResultActionsProps = {
  /** Analytics name of the tool, e.g. "snack_checker". */
  tool: string;
  tip?: { href: string; title: string; lead?: string };
  share?: { label: string; lines: string[] };
  /** Shows "בואו נדבר על הליווי האישי" (only where it comes naturally). */
  coaching?: boolean;
  children?: React.ReactNode;
};

/** The shared ending of every tool result: tip link, WhatsApp share, community and (optionally) coaching. */
export function ToolResultActions({ tool, tip, share, coaching = false, children }: ToolResultActionsProps) {
  return (
    <div className="mt-6 space-y-5">
      {tip && (
        <p className="leading-7">
          <span className="text-muted">{tip.lead ?? "רוצים להבין למה? לטיף המלא:"} </span>
          <Link
            href={tip.href}
            onClick={() => trackEvent("tool_tip_click", { tool, tip: tip.href })}
            className="inline-flex items-center gap-1.5 font-semibold text-forest underline decoration-accent decoration-2 underline-offset-4"
          >
            {tip.title}
            <ArrowLeft aria-hidden="true" className="size-4" />
          </Link>
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {children}
        {share && (
          <Button asChild>
            <a
              href={whatsAppShareUrl(share.lines)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("tool_whatsapp_share", { tool })}
            >
              <MessageCircle aria-hidden="true" />
              {share.label}
              <span className="sr-only"> (נפתח בוואטסאפ)</span>
            </a>
          </Button>
        )}
        <CommunityButton variant="outline" fallbackHref="/#community" />
        {coaching && (
          <Button asChild variant="soft">
            <Link href="/contact" onClick={() => trackEvent("tool_coaching_click", { tool })}>
              בואו נדבר על הליווי האישי
              <ArrowLeft aria-hidden="true" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}

/** Small row of answer buttons used by the step-by-step tools (44px+ tap targets). */
export function OptionButton({
  selected,
  onClick,
  children,
  role = "radio",
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  role?: "radio" | "checkbox";
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      onClick={onClick}
      className={
        selected
          ? "min-h-11 rounded-xl border-2 border-forest bg-forest px-4 py-2 text-start font-semibold text-white transition-colors"
          : "min-h-11 rounded-xl border-2 border-line bg-white px-4 py-2 text-start transition-colors hover:border-sage"
      }
    >
      {children}
    </button>
  );
}
