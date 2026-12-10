import { getRecipe, type Recipe } from "./articles";

/**
 * Recipe booklets: a themed set of recipes from articles.ts, shown together at
 * /recipes/booklet and offered as a PDF download.
 *
 * The PDF in /public/booklets is generated from the booklet page (print layout).
 * After changing a booklet's recipes, regenerate the PDF so the two stay the same.
 */
export type Booklet = {
  title: string;
  subtitle: string;
  intro: string;
  recipeSlugs: string[];
  coverImage: string;
  coverImageAlt: string;
  pdf: string;
};

export const dessertBooklet: Booklet = {
  title: "קינוח שהוא ארוחה מאוזנת",
  subtitle: "5 מתכונים קלים מאבקת וויק-שייק",
  intro:
    "מתחשק מתוק? אפשר ליהנות ממנו בתוך שגרה מאוזנת. חמישה מתכונים קלים, רובם בלי אפייה, שמכינים בכמה דקות מאבקת הוויק-שייק ומצרכים שיש בבית.",
  recipeSlugs: ["protein-cookie-dough", "chocolate-mousse", "tahini-almond-balls", "oat-banana-cookies", "krembo-cake"],
  coverImage: "/images/recipe-krembo-cake.jpg",
  coverImageAlt: "עוגת קרמבו בקופסת זכוכית קטנה: בסיס שוקולדי, קרם בהיר וציפוי שוקולד",
  pdf: "/booklets/kinuach-aruha-meuzenet.pdf",
};

export function bookletRecipes(booklet: Booklet): Recipe[] {
  return booklet.recipeSlugs.map((slug) => {
    const recipe = getRecipe(slug);
    if (!recipe) throw new Error(`Booklet recipe not found: ${slug}`);
    return recipe;
  });
}
