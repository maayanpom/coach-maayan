import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleDetail, pickRelated } from "@/components/content/ArticleDetail";
import { getTip, sortedTips, tips } from "@/content/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return tips.map((tip) => ({ slug: tip.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tips/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tip = getTip(slug);
  if (!tip) return {};
  return {
    title: tip.title,
    description: tip.excerpt,
    alternates: { canonical: `/tips/${tip.slug}` },
    openGraph: {
      type: "article",
      title: tip.title,
      description: tip.excerpt,
      ...(tip.image && { images: [{ url: tip.image, alt: tip.imageAlt ?? "" }] }),
    },
  };
}

export default async function TipPage({ params }: PageProps<"/tips/[slug]">) {
  const { slug } = await params;
  const tip = getTip(slug);
  if (!tip) notFound();

  return <ArticleDetail article={tip} related={pickRelated(tip, sortedTips)} />;
}
