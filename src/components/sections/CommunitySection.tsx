import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BarChart3, CalendarCheck, Lightbulb, Salad, Sprout } from "lucide-react";

import { CommunityButton } from "@/components/shared/CommunityButton";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getPublishedPosts } from "@/lib/feed";
import { formatPostDate, type FeedPost } from "@/lib/feed-shared";

const themes = [
  { icon: Lightbulb, title: "טיפים מעשיים", description: "רעיונות קטנים לאורח חיים בריא שאפשר ליישם כבר היום." },
  { icon: Salad, title: "מתכונים פשוטים", description: "ארוחות וקינוחים קלים להכנה, עם מה שיש בבית." },
  { icon: Sprout, title: "בניית הרגלים", description: "תובנות על שגרה, שובע, שתייה ואיזון, בלי אשמה." },
  { icon: CalendarCheck, title: "מתאים ללו״ז עמוס", description: "תוכן קצר וממוקד שלא דורש זמן או ציוד מיוחד." },
];

export async function CommunitySection() {
  const latestPosts = await getPublishedPosts({ limit: 3 });

  return (
    <section id="community" aria-labelledby="community-title" className="section-y bg-sage-soft">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <SectionHeading
            id="community-title"
            eyebrow="קהילת וואטסאפ חינמית"
            title="השראה קטנה, ישר לוואטסאפ"
            intro="קהילה שבה אני משתפת רעיונות פשוטים, מתכונים קלים וטיפים שעוזרים לשמור על אורח חיים בריא 🥤 מעניין גם אותך לאכול בריא ביום-יום בלי להסתבך ולהרגיש טוב יותר? ההצטרפות חינמית, ואפשר לעזוב בכל רגע."
          />

          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {themes.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-forest shadow-sm">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <CommunityButton variant="primary" size="lg" />
            <p className="mt-4 max-w-md text-sm leading-6 text-muted">
              הקהילה נועדה לתוכן והשראה כלליים, ואינה מחליפה ליווי אישי או ייעוץ מקצועי.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="group/img relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgba(38,58,48,0.45)]">
            <Image
              src="/images/shared-brunch.jpg"
              alt="שולחן ארוחת בוקר משותף עם ופלים, פירות, ביצים וכוסות מיץ"
              fill
              sizes="(min-width: 1024px) 34vw, 90vw"
              className="object-cover transition-transform duration-[1.2s] ease-out motion-safe:group-hover/img:scale-105"
            />
          </div>
          <div className="absolute -bottom-6 start-6 max-w-[15rem] rounded-2xl bg-white p-5 shadow-lg sm:start-10">
            <p className="text-sm font-semibold text-accent-strong">מה מחכה בקהילה</p>
            <p className="mt-1 font-display text-lg font-bold leading-snug text-forest-deep">רעיון אחד קטן, בכל פעם</p>
          </div>
        </div>
      </div>

      {latestPosts.length > 0 && <LatestPosts posts={latestPosts} />}
    </section>
  );
}

/** Teaser of the newest community-feed posts. Hidden when there are none. */
function LatestPosts({ posts }: { posts: FeedPost[] }) {
  return (
    <div className="container-page mt-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h3 className="text-2xl font-bold">מה חדש בקהילה</h3>
        <Link
          href="/community"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
        >
          לכל העדכונים
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href="/community"
              className="group flex h-full gap-4 rounded-2xl bg-white p-4 transition-shadow hover:shadow-[0_16px_32px_-22px_rgba(38,58,48,0.4)]"
            >
              {post.imageUrl && (
                <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-sage-soft">
                  <Image src={post.imageUrl} alt="" fill sizes="5rem" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-110" />
                </span>
              )}
              <span className="min-w-0 flex-1">
                <time dateTime={post.publishedAt} className="text-xs font-medium text-accent-strong">
                  {formatPostDate(post.publishedAt)}
                </time>
                <span className="mt-1 line-clamp-2 block font-semibold leading-6 text-forest-deep group-hover:text-forest">
                  {post.title || post.body.split("\n")[0] || "עדכון חדש"}
                </span>
                {post.poll && (
                  <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-muted">
                    <BarChart3 aria-hidden="true" className="size-3.5" />
                    כולל סקר
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
