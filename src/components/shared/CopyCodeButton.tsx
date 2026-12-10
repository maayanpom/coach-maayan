"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Status = "idle" | "copied" | "error";

async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for non-secure contexts / older browsers.
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(textarea);
  if (!ok) throw new Error("copy failed");
}

export function CopyCodeButton({ code, className }: { code: string; className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleCopy() {
    try {
      await copyText(code);
      setStatus("copied");
      trackEvent("discount_code_copied");
    } catch {
      setStatus("error");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex h-11 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors",
          status === "copied" ? "bg-sage text-forest-deep" : "bg-forest text-white hover:bg-forest-deep",
          className,
        )}
      >
        {status === "copied" ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
        {status === "copied" ? "הקוד הועתק" : "העתקת הקוד"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {status === "copied" && "קוד ההטבה הועתק"}
        {status === "error" && "לא הצלחנו להעתיק. אפשר לסמן את הקוד ולהעתיק ידנית"}
      </span>
      {status === "error" && (
        <p className="basis-full text-sm text-accent-strong">לא הצלחנו להעתיק. אפשר לסמן את הקוד ולהעתיק ידנית.</p>
      )}
    </>
  );
}
