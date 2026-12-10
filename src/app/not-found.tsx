import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";

// Rendered by the root layout (outside the (site) group), so it brings its own header and footer.
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <div className="container-page flex flex-col items-center py-24 text-center md:py-32">
          <p aria-hidden="true" className="font-display text-7xl font-bold text-sage">
            404
          </p>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">העמוד הזה לא נמצא</h1>
          <p className="mt-4 max-w-md text-lg leading-8 text-muted">
            ייתכן שהקישור השתנה או שהעמוד הוסר. אפשר לחזור לעמוד הבית או להציץ בטיפים ובמתכונים.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/">
                לעמוד הבית
                <ArrowLeft aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/recipes">למתכונים</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
