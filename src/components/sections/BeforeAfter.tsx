import Image from "next/image";

/**
 * Maayan's own before/after, shown on /about as part of her personal story (her request).
 * The section stays hidden until both photos exist. Keep it here, as her story, and out of
 * ads: Meta doesn't allow before/after images in weight-related ads. No weights or numbers.
 */
const photos = {
  before: { src: "", alt: "מעיין לפני תחילת הדרך" },
  after: { src: "/images/maayan-after.jpg", alt: "מעיין היום, בחולצה שחורה ומכנסיים בהירים, מחייכת מול המראה" },
};

export function BeforeAfter() {
  if (!photos.before.src || !photos.after.src) return null;

  return (
    <section aria-labelledby="journey-title" className="pb-20 md:pb-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 id="journey-title" className="text-3xl font-bold sm:text-4xl">
            הדרך שלי, לפני ועכשיו
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            צעד אחרי צעד והרגל אחרי הרגל. זו הדרך האישית שלי, ואצל כל אחת הדרך והקצב נראים אחרת.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:gap-6">
          {(["before", "after"] as const).map((key) => (
            <figure key={key} data-reveal>
              <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] bg-sage-soft">
                <Image src={photos[key].src} alt={photos[key].alt} fill sizes="(min-width: 768px) 22rem, 45vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-center font-semibold text-forest">{key === "before" ? "לפני" : "היום"}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
