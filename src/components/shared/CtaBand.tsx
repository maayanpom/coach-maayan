import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { CommunityButton } from "@/components/shared/CommunityButton";
import { Button } from "@/components/ui/button";

type CtaBandProps = {
  title?: string;
  text?: string;
};

/** Closing call to action for inner pages: coaching first, community second. */
export function CtaBand({
  title = "רוצים להתחיל בצעד קטן?",
  text = "אפשר לקבוע שיחת היכרות על הליווי האישי, או להצטרף לקהילה החינמית ולקבל השראה בקצב שלכם.",
}: CtaBandProps) {
  return (
    <section aria-label="הצעד הבא" className="pb-20 md:pb-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-12 text-center sm:px-12 md:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -end-20 size-80 rounded-full border border-white/10" />
          <h2 className="relative text-3xl font-bold !text-cream sm:text-4xl">{title}</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg leading-8 text-cream/85">{text}</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="light" size="lg">
              <Link href="/contact">
                בואו נדבר על הליווי האישי
                <ArrowLeft aria-hidden="true" />
              </Link>
            </Button>
            <CommunityButton variant="ghostLight" size="lg" fallbackHref="/#community" />
          </div>
        </div>
      </div>
    </section>
  );
}
