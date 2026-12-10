"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppChatUrl } from "@/lib/links";
import { cn } from "@/lib/utils";

type Values = { name: string; contact: string; topic: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "submitting" | "success" | "error" | "not-configured";

const topics = ["ליווי אישי", "קהילת הוואטסאפ", "שאלה כללית"];
const MESSAGE_MAX = 1200;
/** The form service can be slow; give up after this long and offer other ways to reach out. */
const SUBMIT_TIMEOUT_MS = 45_000;
const SLOW_HINT_MS = 8_000;
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isPhone(value: string) {
  const digits = value.replace(/[\s\-()+.]/g, "");
  return /^\d{9,15}$/.test(digits);
}

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "נשמח לדעת איך לפנות אלייך (לפחות 2 תווים)";
  const contact = values.contact.trim();
  if (!contact) errors.contact = "צריך להשאיר אימייל או מספר טלפון כדי שאוכל לחזור אלייך";
  else if (!emailPattern.test(contact) && !isPhone(contact))
    errors.contact = "זה לא נראה כמו אימייל או מספר טלפון תקין";
  if (values.message.length > MESSAGE_MAX) errors.message = `ההודעה ארוכה מדי (עד ${MESSAGE_MAX} תווים)`;
  return errors;
}

/** Form fields as the mail service expects them. Web3Forms gets a subject and a reply-to address. */
function buildPayload(values: Values, web3formsKey: string) {
  const fields = {
    name: values.name.trim(),
    contact: values.contact.trim(),
    topic: values.topic,
    message: values.message.trim() || "(לא נכתבה הודעה)",
  };
  if (!web3formsKey) return { ...fields, source: "website-contact-form" };
  const isEmail = emailPattern.test(fields.contact);
  return {
    access_key: web3formsKey,
    subject: `פנייה חדשה מהאתר: ${fields.topic}`,
    from_name: "האתר של מעיין פאר",
    "שם": fields.name,
    "אימייל או טלפון": fields.contact,
    "נושא": fields.topic,
    "הודעה": fields.message,
    ...(isEmail && { email: fields.contact, replyto: fields.contact }),
  };
}

export function ContactForm({ defaultTopic = topics[0] }: { defaultTopic?: string }) {
  const web3formsKey = siteConfig.contact.web3formsKey;
  const endpoint = web3formsKey ? WEB3FORMS_URL : siteConfig.contact.formEndpoint;
  const whatsappUrl = getWhatsAppChatUrl();
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({ name: "", contact: "", topic: defaultTopic, message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [slow, setSlow] = useState(false);

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
    if (status === "error" || status === "not-configured") setStatus("idle");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof Values)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Honeypot: real visitors never fill this hidden field.
    const honeypot = new FormData(event.currentTarget).get("company");
    if (honeypot) return;

    if (!endpoint) {
      setStatus("not-configured");
      return;
    }

    setStatus("submitting");
    setSlow(false);
    const controller = new AbortController();
    const slowTimer = setTimeout(() => setSlow(true), SLOW_HINT_MS);
    const abortTimer = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        signal: controller.signal,
        // Send only the site origin as referrer, so the form service sees one address for every page
        // (FormSubmit asks for a separate email activation per referring URL).
        referrerPolicy: "origin",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(buildPayload(values, web3formsKey)),
      });
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      // Some services (e.g. FormSubmit before its one-time activation) reply 200 with `success: false`.
      const result = await response.json().catch(() => null);
      if (result && (result.success === false || result.success === "false")) throw new Error("Not delivered");
      setStatus("success");
      trackEvent("contact_form_submitted", { topic: values.topic });
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(abortTimer);
      setSlow(false);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-[var(--radius-card)] border border-sage bg-sage-soft p-8 text-center">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-10 text-forest" />
        <h3 className="mt-4 text-2xl font-bold">הפנייה התקבלה, תודה!</h3>
        <p className="mt-2 text-muted">אחזור אלייך בהקדם האפשרי.</p>
      </div>
    );
  }

  const fieldError = (key: keyof Values) =>
    errors[key] ? (
      <p id={`${formId}-${key}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-accent-strong">
        <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
        {errors[key]}
      </p>
    ) : null;

  const a11y = (key: keyof Values, hintId?: string) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": [errors[key] ? `${formId}-${key}-error` : null, hintId].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="relative space-y-6" aria-describedby={!endpoint ? `${formId}-setup` : undefined}>
      {!endpoint && (
        <p
          id={`${formId}-setup`}
          className="flex gap-2 rounded-xl border border-dashed border-accent/60 bg-accent-soft/50 p-4 text-sm leading-6 text-accent-strong"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          הטופס עדיין לא מחובר לשליחה. אפשר למלא אותו, אבל ההודעה לא תישלח עד שהחיבור יוגדר.
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${formId}-name`}>שם *</Label>
          <Input
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            required
            {...a11y("name")}
          />
          {fieldError("name")}
        </div>
        <div>
          <Label htmlFor={`${formId}-contact`}>אימייל או טלפון *</Label>
          <Input
            id={`${formId}-contact`}
            name="contact"
            autoComplete="email"
            inputMode="email"
            dir="auto"
            className="text-start"
            value={values.contact}
            onChange={(e) => update("contact", e.target.value)}
            required
            {...a11y("contact")}
          />
          {fieldError("contact")}
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-forest-deep">במה אפשר לעזור?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((topic) => (
            <label
              key={topic}
              className={cn(
                "cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-strong",
                values.topic === topic ? "border-forest bg-forest text-white" : "border-line bg-white hover:border-sage",
              )}
            >
              <input
                type="radio"
                name="topic"
                value={topic}
                checked={values.topic === topic}
                onChange={() => update("topic", topic)}
                className="sr-only"
              />
              {topic}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <Label htmlFor={`${formId}-message`}>
          הודעה <span className="font-normal text-muted">(לא חובה)</span>
        </Label>
        <Textarea
          id={`${formId}-message`}
          name="message"
          rows={4}
          placeholder="ספרו לי בכמה מילים מה הביא אתכם לכאן"
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          maxLength={MESSAGE_MAX + 200}
          {...a11y("message")}
        />
        {fieldError("message")}
      </div>

      {/* Honeypot field, hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label>
          חברה
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="text-xs leading-5 text-muted">
        הפרטים ישמשו רק כדי לחזור אלייך בנוגע לפנייה. למידע נוסף ראו{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-forest">
          מדיניות הפרטיות
        </Link>
        .
      </p>

      <div className="flex flex-col items-start gap-4">
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden="true" className="animate-spin" />
              שולחים...
            </>
          ) : (
            <>
              שליחת הפנייה
              <Send aria-hidden="true" className="-scale-x-100" />
            </>
          )}
        </Button>

        <div role="alert" aria-live="assertive" className="w-full empty:hidden">
          {status === "submitting" && slow && (
            <p role="status" className="text-sm leading-6 text-muted">
              השליחה לוקחת קצת יותר זמן מהרגיל, עוד רגע...
            </p>
          )}
          {status === "error" && (
            <p className="rounded-xl border border-accent/60 bg-accent-soft/60 p-4 text-sm leading-6 text-accent-strong">
              משהו השתבש והפנייה לא נשלחה. אפשר לנסות שוב בעוד רגע, או לפנות ישירות{" "}
              {whatsappUrl && (
                <>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                    בוואטסאפ
                  </a>{" "}
                  או{" "}
                </>
              )}
              במייל{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold underline underline-offset-4" dir="ltr">
                {siteConfig.contact.email}
              </a>
              .
            </p>
          )}
          {status === "not-configured" && (
            <p className="rounded-xl border border-accent/60 bg-accent-soft/60 p-4 text-sm leading-6 text-accent-strong">
              הפרטים תקינים, אבל הטופס עדיין לא מחובר ולכן ההודעה <strong>לא נשלחה</strong>. בינתיים אפשר ליצור קשר בדרכים
              האחרות שמופיעות בעמוד, כשהן זמינות.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
