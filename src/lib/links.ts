import { siteConfig } from "@/config/site";

/** Returns the community invite URL, or null when it hasn't been configured yet. */
export function getCommunityUrl(): string | null {
  return siteConfig.whatsapp.communityUrl || null;
}

/** Builds a wa.me chat link to Maayan's business number, or null when not configured. */
export function getWhatsAppChatUrl(message: string = siteConfig.whatsapp.coachingMessage): string | null {
  const digits = siteConfig.whatsapp.contactNumber.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getEmailUrl(): string | null {
  return siteConfig.contact.email ? `mailto:${siteConfig.contact.email}` : null;
}

export function getSocialLinks() {
  const labels: Record<keyof typeof siteConfig.social, string> = {
    instagram: "אינסטגרם",
    facebook: "פייסבוק",
    tiktok: "טיקטוק",
  };
  return (Object.keys(labels) as (keyof typeof labels)[])
    .filter((key) => siteConfig.social[key])
    .map((key) => ({ key, label: labels[key], href: siteConfig.social[key] }));
}

/** Props for links that open outside the site. */
export const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;
