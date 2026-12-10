/**
 * Recommended products. Product names, descriptions and URLs must come from
 * the official retailer materials — do not fill in from memory.
 * While `isPlaceholder` is true the card renders as a neutral placeholder
 * and no purchase link is shown.
 */
export type Product = {
  id: string;
  name: string;
  description: string;
  /** External product page. Leave empty to fall back to the main retailer URL. */
  url: string;
  /** Optional image path under /public. Leave empty for a neutral placeholder. */
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
};

export const products: Product[] = [
  {
    id: "wake-shake",
    name: "WAKE שייק",
    description:
      "ארוחת בוקר בכוס אחת, מוכנה תוך דקה עם מים. טעים ומשביע, ובכל מנה 25 גרם חלבון, 21 ויטמינים ומינרלים, סיבים ו-3 גרם קריאטין. אריזה של 1,080 גרם מספיקה ל-20 ארוחות, בעלות של 14.8 עד 19.5 ₪ לארוחה בהתאם למארז.",
    url: "https://holdon.co.il/shop/product/107?refid=u_HkPqTu",
    image: "/images/product-wake-shake-hazelnut.jpg",
    imageAlt: "אריזת WAKE שייק של HoldOn ולצידה כוס שייק עם אגוזי לוז",
    isPlaceholder: false,
  },
  {
    id: "my-shia",
    name: "MY-שיא",
    description:
      "משקה חמצמץ ומרענן עם נוגדי חמצון וסיבים פרה-ביוטיים, 10 רכיבים במנה אחת. מערבבים עם מים ומקבלים משקה טעים לאורך היום.",
    url: "https://holdon.co.il/shop/product/105?refid=u_HkPqTu",
    image: "/images/product-my-shia-pineapple.jpg",
    imageAlt: "צנצנת ובקבוק MY-שיא של HoldOn ליד אננס ופלחי אננס",
    isPlaceholder: false,
  },
];
