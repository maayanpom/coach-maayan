import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { siteConfig } from "@/config/site";

// Admin pages depend on the signed-in session, so never prerender or cache them.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { default: "ניהול", template: `%s · ניהול | ${siteConfig.name}` },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full bg-forest font-display text-lg font-bold text-cream"
            >
              מ
            </span>
            <span className="font-display text-lg font-bold text-forest-deep">ניהול האתר</span>
          </Link>
          <Link
            href="/community"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
          >
            לצפייה באתר
            <ExternalLink aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        {children}
      </main>
    </>
  );
}
