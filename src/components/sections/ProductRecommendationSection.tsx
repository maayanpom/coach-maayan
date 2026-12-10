import Image from "next/image";
import { ExternalLink, Info, Package } from "lucide-react";

import { CopyCodeButton } from "@/components/shared/CopyCodeButton";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { products, type Product } from "@/content/products";
import { externalLinkProps } from "@/lib/links";

export function ProductRecommendationSection() {
  const { discountCode, discountDescription, retailerUrl, retailerName, disclosure } = siteConfig.affiliate;

  return (
    <section id="recommendations" aria-labelledby="recommendations-title" className="section-y bg-white">
      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="recommendations-title"
            eyebrow="המלצות שלי"
            title="שייקים שאני אוהבת, למי שמחפש פתרון נוח"
            intro={
              <>
                <p>
                  יש בקרים שבורחים וימים עמוסים במיוחד. יש מי שמוצאים בשייק דרך נוחה לשלב משהו טעים בשגרה,
                  ואלה המוצרים שאני ממליצה עליהם.
                </p>
                <p className="mt-4">
                  זו אפשרות, לא חובה: הליווי והקהילה לא תלויים ברכישה של שום מוצר, ושייק הוא תוספת לשגרה ולא תחליף לאכילה מגוונת ומאוזנת.
                </p>
              </>
            }
          />

          <div className="mt-10 rounded-[var(--radius-card)] border border-line bg-cream p-6">
            <p className="text-sm font-semibold text-forest-deep">קוד ההטבה שלי</p>
            {discountCode ? (
              <>
                {discountDescription && <p className="mt-1 text-sm text-muted">{discountDescription}</p>}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <code
                    dir="ltr"
                    className="rounded-lg border-2 border-dashed border-accent bg-white px-5 py-2 font-mono text-lg font-bold tracking-widest text-forest-deep select-all"
                  >
                    {discountCode}
                  </code>
                  <CopyCodeButton code={discountCode} />
                </div>
              </>
            ) : (
              <p className="mt-3 rounded-lg border border-dashed border-line bg-white px-4 py-3 text-sm text-muted">
                קוד ההטבה יתפרסם כאן בקרוב.
              </p>
            )}

            {retailerUrl && (
              <Button asChild variant="outline" className="mt-6">
                <a href={retailerUrl} {...externalLinkProps}>
                  {retailerName ? `להזמנה באתר ${retailerName}` : "להזמנה באתר החנות"}
                  <ExternalLink aria-hidden="true" />
                  <span className="sr-only">(נפתח בחלון חדש)</span>
                </a>
              </Button>
            )}

            <p className="mt-6 flex gap-2 border-t border-line pt-4 text-sm leading-6 text-muted">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-strong" />
              <span>
                <strong className="font-semibold text-ink">גילוי נאות: </strong>
                {disclosure}
              </span>
            </p>
          </div>
        </div>

        <div>
          <div className="group/img relative aspect-[16/9] overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src="/images/wake-shake-pour.jpg"
              alt="שייק תותים נמזג מבלנדר לכוס, ולידו אריזת WAKE שייק של HoldOn על שולחן עץ בגינה"
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-out motion-safe:group-hover/img:scale-105"
            />
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} fallbackUrl={retailerUrl} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, fallbackUrl }: { product: Product; fallbackUrl: string }) {
  const url = product.isPlaceholder ? "" : product.url || fallbackUrl;

  return (
    <article className="flex h-full gap-4 rounded-2xl border border-line bg-cream/50 p-4 sm:flex-col sm:gap-0">
      <div className="relative grid aspect-square w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-sage-soft text-forest/60 sm:mb-4 sm:w-full">
        {product.image ? (
          <Image src={product.image} alt={product.imageAlt} fill sizes="(min-width: 640px) 12rem, 5rem" className="object-cover" />
        ) : (
          <Package aria-hidden="true" className="size-8 sm:size-10" strokeWidth={1.4} />
        )}
      </div>
      <div className="flex flex-1 flex-col">
        {product.isPlaceholder && <DemoBadge className="mb-2 self-start">מקום למוצר</DemoBadge>}
        <h3 className="font-sans text-base font-bold">{product.name}</h3>
        <p className="mt-1 flex-1 text-sm leading-6 text-muted">{product.description}</p>
        {url && (
          <a
            href={url}
            {...externalLinkProps}
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-forest underline-offset-4 hover:underline"
          >
            לפרטים ולהזמנה
            <ExternalLink aria-hidden="true" className="size-3.5" />
            <span className="sr-only">(נפתח בחלון חדש)</span>
          </a>
        )}
      </div>
    </article>
  );
}
