"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { CommunityButton } from "@/components/shared/CommunityButton";
import { siteConfig } from "@/config/site";
import { NavLinks } from "./NavLinks";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="grid size-11 place-items-center rounded-xl border border-line bg-white text-forest-deep transition-colors hover:border-sage"
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        <span className="sr-only">{open ? "סגירת התפריט" : "פתיחת התפריט"}</span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 top-[var(--header-height)] bottom-0 z-40 overflow-y-auto bg-cream"
      >
        <nav aria-label="ניווט ראשי" className="container-page flex min-h-full flex-col py-6">
          <NavLinks orientation="vertical" onNavigate={close} firstLinkRef={firstLinkRef} />
          <div className="mt-8 flex flex-col gap-3" onClick={close}>
            <CommunityButton variant="primary" size="lg" fallbackHref="/#community" className="w-full" />
          </div>
          <p className="mt-auto pt-10 text-sm text-muted">{siteConfig.tagline}</p>
        </nav>
      </div>
    </div>
  );
}
