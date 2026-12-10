import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleDetail, pickRelated } from "@/components/content/ArticleDetail";
import { getRecipe, recipes, sortedRecipes } from "@/content/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return recipes.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({ params }: PageProps<"/recipes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) return {};
  return {
    title: recipe.title,
    description: recipe.excerpt,
    alternates: { canonical: `/recipes/${recipe.slug}` },
    openGraph: {
      type: "article",
      title: recipe.title,
      description: recipe.excerpt,
      ...(recipe.image && { images: [{ url: recipe.image, alt: recipe.imageAlt ?? "" }] }),
    },
  };
}

export default async function RecipePage({ params }: PageProps<"/recipes/[slug]">) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();

  return <ArticleDetail article={recipe} related={pickRelated(recipe, sortedRecipes)} />;
}
