import { Footer } from "@/components/layout/Footer";
import { FloatingCommunityButton } from "@/components/layout/FloatingCommunityButton";
import { Header } from "@/components/layout/Header";
import { RevealOnScroll } from "@/components/layout/RevealOnScroll";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingCommunityButton />
      <RevealOnScroll />
    </>
  );
}
