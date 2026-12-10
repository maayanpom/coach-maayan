import Link from "next/link";

import { CommunityButton } from "@/components/shared/CommunityButton";
import { heroMedia, navigation, siteConfig } from "@/config/site";
import { externalLinkProps, getEmailUrl, getSocialLinks } from "@/lib/links";
import { BrandMark } from "./Header";

const legalLinks = [
  { label: "צרו קשר", href: "/contact" },
  { label: "מדיניות פרטיות", href: "/privacy" },
  { label: "הצהרת נגישות", href: "/accessibility" },
];

export function Footer() {
  const emailUrl = getEmailUrl();
  const socialLinks = getSocialLinks();

  return (
    <footer className="bg-forest-deep text-cream print:hidden">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <BrandMark inverted />
          <p className="mt-6 text-cream/80 leading-7">
            ליווי אישי, קהילה ותוכן מעשי לאורח חיים בריא ומאוזן, בקצב שמתאים לחיים האמיתיים.
          </p>
          <CommunityButton variant="ghostLight" size="sm" fallbackHref="/#community" className="mt-6" />
        </div>

        <nav aria-label="ניווט בתחתית העמוד">
          <h2 className="mb-4 font-sans text-sm font-semibold tracking-wide !text-sage">ניווט</h2>
          <ul className="space-y-2.5">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream/85 transition-colors hover:text-white hover:underline underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-sans text-sm font-semibold tracking-wide !text-sage">מידע ויצירת קשר</h2>
          <ul className="space-y-2.5">
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream/85 transition-colors hover:text-white hover:underline underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
            {emailUrl && (
              <li>
                <a href={emailUrl} className="text-cream/85 hover:text-white hover:underline underline-offset-4">
                  <span dir="ltr">{siteConfig.contact.email}</span>
                </a>
              </li>
            )}
            {socialLinks.map((link) => (
              <li key={link.key}>
                <a href={link.href} {...externalLinkProps} className="text-cream/85 hover:text-white hover:underline underline-offset-4">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page space-y-3 py-8 text-sm leading-6 text-cream/70">
          <p>
            התכנים באתר הם מידע כללי והשראה לאורח חיים בריא, ואינם מהווים ייעוץ רפואי, טיפול או ייעוץ תזונתי קליני.
            במצב רפואי, בהריון והנקה או בקושי מורכב סביב אוכל, מומלץ להתייעץ עם רופא או רופאה ועם דיאטן או דיאטנית קלינית מורשים.
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-1">
            <span>© {siteConfig.name}</span>
            <span>
              צילומי אוכל:{" "}
              <a href="https://unsplash.com" {...externalLinkProps} className="underline underline-offset-4 hover:text-white">
                Unsplash
              </a>
            </span>
            <span>
              וידאו:{" "}
              <a href={heroMedia.credit.href} {...externalLinkProps} className="underline underline-offset-4 hover:text-white">
                {heroMedia.credit.label}
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
