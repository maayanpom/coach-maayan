import { DemoBadge } from "@/components/shared/DemoBadge";

type LegalSection = { title: string; paragraphs: string[] };

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <div className="container-page py-14 md:py-20">
      <div className="max-w-3xl">
        <DemoBadge>טיוטה ראשונית. יש להשלים פרטים ולבדוק מול ייעוץ משפטי לפני פרסום</DemoBadge>
        <h1 className="mt-6 text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-muted">{intro}</p>
        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-bold">{section.title}</h2>
              <div className="mt-3 space-y-3 leading-8">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
