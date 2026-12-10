import type { Metadata } from "next";

import { ContactSection } from "@/components/contact/ContactSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CoachingSection } from "@/components/sections/CoachingSection";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { HeroSection } from "@/components/sections/HeroSection";
import { PillarsSection } from "@/components/sections/PillarsSection";
import { ProductRecommendationSection } from "@/components/sections/ProductRecommendationSection";
import { RecipesSection } from "@/components/sections/RecipesSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// The community section shows the latest feed posts; admin actions revalidate on publish.
export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PillarsSection />
      <AboutSection />
      <CoachingSection />
      <CommunitySection />
      <RecipesSection />
      <ProductRecommendationSection />
      <TestimonialSection />
      <FAQAccordion />
      <ContactSection />
    </>
  );
}
