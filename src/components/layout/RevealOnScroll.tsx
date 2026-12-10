"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades `[data-reveal]` elements in as they scroll into view.
 * Elements already on screen when the page loads are left alone (no flash), and nothing
 * is hidden for visitors who prefer reduced motion or when IntersectionObserver is missing.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal='done'])")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "done";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    for (const element of elements) {
      const { top } = element.getBoundingClientRect();
      if (top < window.innerHeight * 0.92) {
        element.dataset.reveal = "done";
      } else {
        element.dataset.reveal = "pending";
        observer.observe(element);
      }
    }

    return () => {
      observer.disconnect();
      // Never leave content hidden if the component unmounts mid-way.
      for (const element of elements) if (element.dataset.reveal === "pending") element.dataset.reveal = "done";
    };
  }, [pathname]);

  return null;
}
