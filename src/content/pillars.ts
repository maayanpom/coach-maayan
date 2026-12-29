/** The three ways Maayan helps, shown as expanding image cards on the homepage. */
export type Pillar = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  image: string;
  imageAlt: string;
};

export const pillars: Pillar[] = [
  {
    eyebrow: "ליווי אישי",
    title: "שגרה בריאה שבנויה סביבכם",
    description: "תהליך אישי שבו בונים יחד הרגלים קטנים ומעשיים, בקצב שמתאים לעבודה, למשפחה ולחיים האמיתיים.",
    cta: "לפרטים על הליווי",
    href: "/coaching",
    image: "/images/card-coaching.jpg",
    imageAlt: "קערה עם ביצה, אבוקדו, ירקות ירוקים ועגבניות על שולחן עץ",
  },
  {
    eyebrow: "קהילת וואטסאפ",
    title: "השראה קטנה, כל כמה ימים",
    description: "טיפים, מתכונים, סיפורים וסקרים מהקהילה. חינם, בלי התחייבות, ואפשר לעזוב בכל רגע.",
    cta: "למה שחדש בקהילה",
    href: "/community",
    image: "/images/card-community.jpg",
    imageAlt: "צלחת פירות צבעונית על רקע כחול כהה",
  },
  {
    eyebrow: "מתכונים וטיפים",
    title: "אוכל טוב, בלי לסבך",
    description: "מתכונים קלים ורעיונות לשגרה, לימים שבהם רוצים לאכול טוב בלי להשקיע שעות במטבח.",
    cta: "לכל המתכונים",
    href: "/recipes",
    image: "/images/card-recipes.jpg",
    imageAlt: "סלט עלים ירוקים עם אבוקדו, רימונים ופרוסות פפאיה",
  },
];
