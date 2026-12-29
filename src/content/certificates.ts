/**
 * Maayan's certificates, shown on /about.
 *
 * Privacy: before adding a certificate image, cover the ID number (ת"ז) and any
 * other personal number on it. Never publish the original file as-is.
 * To add one: put the redacted image in /public/images/certificates and add an entry.
 */
export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  /** Short facts printed on the certificate, e.g. hours or year. */
  details: string;
  image: string;
  imageAlt: string;
};

export const certificates: Certificate[] = [
  {
    id: "medicoach",
    title: "קורס מאמנים לבריאות ואיכות חיים",
    issuer: "Medicoach, בית ספר לאימון בריאות ואיכות חיים",
    details: "חלק א׳ + ב׳, 80 שעות אקדמיות · 2026",
    image: "/images/certificates/medicoach-coaching-certificate.jpg",
    imageAlt: "תעודת סיום של מעיין פאר בקורס מאמנים לבריאות ואיכות חיים מטעם Medicoach",
  },
  {
    id: "fitk",
    title: "קורס והתמחות למאמנים להתנהלות תזונתית נכונה",
    issuer: "FIT-K Israel",
    details: "2026",
    image: "/images/certificates/fitk-coaching-certificate.jpg",
    imageAlt: "תעודת סיום של מעיין פאר בקורס ובהתמחות של FIT-K למאמנים להתנהלות תזונתית נכונה",
  },
];
