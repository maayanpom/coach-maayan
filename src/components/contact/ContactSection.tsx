import { Mail, MessageCircle } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteConfig } from "@/config/site";
import { externalLinkProps, getEmailUrl, getWhatsAppChatUrl } from "@/lib/links";
import { ContactForm } from "./ContactForm";

export function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const whatsappUrl = getWhatsAppChatUrl();
  const emailUrl = getEmailUrl();

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            as={headingLevel}
            eyebrow="יצירת קשר"
            title="בואו נדבר"
            intro="רוצים לשמוע על הליווי האישי, או סתם יש שאלה? השאירו פרטים ואחזור אליכם לתיאום שיחת היכרות קצרה."
          />

          <ul className="mt-10 space-y-4">
            {whatsappUrl && (
              <li>
                <a
                  href={whatsappUrl}
                  {...externalLinkProps}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-sage"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-sage-soft text-forest">
                    <MessageCircle aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-forest-deep">הודעה בוואטסאפ</span>
                    <span className="block text-sm text-muted">הדרך המהירה לשאול שאלה</span>
                  </span>
                  <span className="sr-only">(נפתח בוואטסאפ)</span>
                </a>
              </li>
            )}
            {emailUrl && (
              <li>
                <a
                  href={emailUrl}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-sage"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-sage-soft text-forest">
                    <Mail aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-forest-deep">אימייל</span>
                    <span className="block text-sm text-muted" dir="ltr">
                      {siteConfig.contact.email}
                    </span>
                  </span>
                </a>
              </li>
            )}
            {!whatsappUrl && !emailUrl && (
              <li className="rounded-2xl border border-dashed border-line p-5 text-sm leading-6 text-muted">
                פרטי התקשרות נוספים, כמו וואטסאפ ואימייל, יתווספו כאן בקרוב.
              </li>
            )}
          </ul>
        </div>

        <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-[0_20px_50px_-35px_rgba(38,58,48,0.4)] sm:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
