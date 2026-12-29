/**
 * Central business configuration.
 *
 * Every external URL, contact detail and affiliate value lives here.
 * Empty strings mean "not supplied yet" — the UI detects them and shows an
 * honest "coming soon" state instead of a fake link. Never put made-up URLs here.
 */

export const siteConfig = {
  name: "מעיין פאר",
  nameLatin: "Maayan Peer",
  tagline: "אורח חיים בריא בגובה העיניים",
  role: "מאמנת לאורח חיים בריא",
  description:
    "ליווי אישי לבניית הרגלים בריאים ומאוזנים שמתאימים לשגרה האמיתית, קהילת וואטסאפ חינמית עם טיפים ומתכונים, ורעיונות פשוטים לאורח חיים בריא.",
  locale: "he_IL",

  /** Public site URL, used for canonical links, sitemap and Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  whatsapp: {
    /** Invitation link to the free community group, e.g. https://chat.whatsapp.com/XXXX */
    communityUrl: "https://chat.whatsapp.com/KetAz9en0POGlwEGwmRDMz",
    /** Business WhatsApp number in international format, digits only, e.g. 9725XXXXXXXX */
    contactNumber: "972547349034",
    /** Pre-filled message when someone opens a WhatsApp chat about coaching. */
    coachingMessage: "היי מעיין, הגעתי מהאתר ואשמח לשמוע על הליווי האישי",
    /** Pre-filled message for organisations asking about employee packages. */
    organizationsMessage: "היי מעיין, הגעתי מהאתר ואשמח לשמוע על מארזים לעובדים",
  },

  contact: {
    /** Public contact email shown on the site. */
    email: "maayanpom@gmail.com",
    /**
     * Where the inquiry form is sent. Set NEXT_PUBLIC_CONTACT_FORM_ENDPOINT to a
     * form service endpoint that accepts JSON POST (e.g. Formspree, Web3Forms,
     * Getform). Until then the form validates but clearly says it cannot send.
     */
    formEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "",
    /**
     * Web3Forms access key (https://web3forms.com). When set, the form sends
     * through Web3Forms instead of formEndpoint. The key is public by design:
     * it only allows sending to the email it was created for.
     */
    web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "",
  },

  affiliate: {
    /** Discount code visitors can use at the external retailer. */
    discountCode: "MA70",
    /** Short description of what the code gives, as stated by the retailer. */
    discountDescription: "₪70 הנחה על ההזמנה הראשונה, בקנייה מעל ₪350",
    /** Main retailer / ordering page. */
    retailerUrl: "https://holdon.co.il/join-community?refid=u_HkPqTu",
    retailerName: "HoldOn",
    disclosure:
      "בחלק מהרכישות דרך הקישור או קוד ההטבה שלי אני עשויה לקבל עמלה, ללא עלות נוספת עבורכם.",
  },

  social: {
    instagram: "https://www.instagram.com/maayan.peer.healthcoach/",
    facebook: "https://www.facebook.com/Maayanpeer.healthcoach",
    tiktok: "",
  },

  legal: {
    /** Name of the person responsible for accessibility inquiries (Israeli regulation). */
    accessibilityContactName: "",
    lastUpdated: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/**
 * Homepage hero background video. Currently a ~21s montage of free Mixkit stock clips of
 * balanced plates: grilled fish and chicken on salad, salmon with vegetables, an egg with
 * toast, and ready smoothies. Hands only, no faces, so it can't be mistaken for Maayan.
 * To use your own clip: add the files to /public/videos (MP4 H.264, ideally also WebM,
 * no audio, ~10–25s, under ~4MB) and update the paths. The poster is shown while loading
 * and to visitors who prefer reduced motion.
 */
export const heroMedia = {
  videoWebm: "/videos/hero-plates.webm",
  videoMp4: "/videos/hero-plates.mp4",
  poster: "/images/hero-plates-poster.jpg",
  credit: { label: "Mixkit", href: "https://mixkit.co" },
} as const;

export const navigation = [
  { label: "הבית", href: "/" },
  { label: "נעים להכיר", href: "/about" },
  { label: "ליווי אישי", href: "/coaching" },
  { label: "מתכונים", href: "/recipes" },
  { label: "טיפים", href: "/tips" },
  { label: "כלים", href: "/tools" },
  { label: "מהקהילה", href: "/community" },
  { label: "מארזים לעובדים", href: "/organizations" },
  { label: "מוצרים שאני ממליצה עליהם", href: "/#recommendations" },
] as const;
