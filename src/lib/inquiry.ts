import { siteConfig } from "@/config/site";

/**
 * Sends an inquiry (contact form, "where to start" quiz) to Maayan's inbox through the
 * configured form service: Web3Forms when NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is set,
 * otherwise the NEXT_PUBLIC_CONTACT_FORM_ENDPOINT service (FormSubmit).
 */

const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isPhone(value: string) {
  const digits = value.replace(/[\s\-()+.]/g, "");
  return /^\d{9,15}$/.test(digits);
}

export function isValidContact(value: string) {
  const trimmed = value.trim();
  return emailPattern.test(trimmed) || isPhone(trimmed);
}

export type Inquiry = {
  name: string;
  contact: string;
  topic: string;
  message: string;
  /** Short tag for the email subject and the source field, e.g. "website-contact-form". */
  source: string;
  /** Extra labelled lines for the email (e.g. the quiz answers). */
  details?: Record<string, string>;
};

function inquiryEndpoint() {
  return siteConfig.contact.web3formsKey ? WEB3FORMS_URL : siteConfig.contact.formEndpoint;
}

export function isInquiryConfigured() {
  return Boolean(inquiryEndpoint());
}

function buildPayload(inquiry: Inquiry) {
  const key = siteConfig.contact.web3formsKey;
  const fields = {
    name: inquiry.name.trim(),
    contact: inquiry.contact.trim(),
    topic: inquiry.topic,
    message: inquiry.message.trim() || "(לא נכתבה הודעה)",
  };
  if (!key) return { ...fields, ...inquiry.details, source: inquiry.source };
  const isEmail = emailPattern.test(fields.contact);
  return {
    access_key: key,
    subject: `פנייה חדשה מהאתר: ${fields.topic}`,
    from_name: "האתר של מעיין פאר",
    "שם": fields.name,
    "אימייל או טלפון": fields.contact,
    "נושא": fields.topic,
    "הודעה": fields.message,
    ...inquiry.details,
    ...(isEmail && { email: fields.contact, replyto: fields.contact }),
  };
}

/** Resolves when the service accepted the inquiry; rejects on any failure or when aborted. */
export async function sendInquiry(inquiry: Inquiry, signal?: AbortSignal) {
  const endpoint = inquiryEndpoint();
  if (!endpoint) throw new Error("Inquiry service not configured");
  const response = await fetch(endpoint, {
    method: "POST",
    signal,
    // Send only the site origin as referrer, so the form service sees one address for every page
    // (FormSubmit asks for a separate email activation per referring URL).
    referrerPolicy: "origin",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(buildPayload(inquiry)),
  });
  if (!response.ok) throw new Error(`Request failed with ${response.status}`);
  // Some services (e.g. FormSubmit before its one-time activation) reply 200 with `success: false`.
  const result = await response.json().catch(() => null);
  if (result && (result.success === false || result.success === "false")) throw new Error("Not delivered");
}
