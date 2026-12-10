import Link from "next/link";

import { CommunityButton } from "@/components/shared/CommunityButton";
import { siteConfig } from "@/config/site";
import { MobileNavigation } from "./MobileNavigation";
import { NavLinks } from "./NavLinks";

export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3">
      <span
        aria-hidden="true"
        className={
          inverted
            ? "grid size-10 place-items-center rounded-full bg-cream font-display text-xl font-bold text-forest"
            : "grid size-10 place-items-center rounded-full bg-forest font-display text-xl font-bold text-cream"
        }
      >
        מ
      </span>
      <span className="flex flex-col leading-tight">
        <span className={inverted ? "font-display text-xl font-bold text-cream" : "font-display text-xl font-bold text-forest-deep"}>
          {siteConfig.name}
        </span>
        <span className={inverted ? "text-xs text-cream/75" : "text-xs text-muted"}>{siteConfig.tagline}</span>
      </span>
      <span className="sr-only">, לעמוד הבית</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-[var(--header-height)] border-b border-line/80 bg-cream print:hidden">
      <div className="container-page flex h-full items-center justify-between gap-6">
        <BrandMark />
        <nav aria-label="ניווט ראשי" className="hidden xl:block">
          <NavLinks />
        </nav>
        <div className="hidden xl:block">
          <CommunityButton variant="primary" size="sm" fallbackHref="/#community" />
        </div>
        <MobileNavigation />
      </div>
    </header>
  );
}
