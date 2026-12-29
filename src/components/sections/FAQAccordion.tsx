import { SectionHeading } from "@/components/shared/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqItems, type FaqItem } from "@/content/faq";

export function FAQAccordion({ items = faqItems }: { items?: FaqItem[] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          id="faq-title"
          eyebrow="שאלות נפוצות"
          title="כמה דברים שכדאי לדעת"
          intro="לא מצאתם תשובה? אפשר תמיד לכתוב לי, ואשמח לענות."
        />
        <Accordion type="single" collapsible className="rounded-[var(--radius-card)] border border-line bg-cream/40 px-6 sm:px-8">
          {items.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
