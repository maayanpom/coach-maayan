import type { Metadata } from "next";

import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "יצירת קשר",
  description: "רוצים לשמוע על הליווי האישי או לשאול שאלה? השאירו פרטים ומעיין תחזור אליכם לתיאום שיחת היכרות.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactSection headingLevel="h1" />;
}
