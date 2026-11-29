import { Row, Section } from "@/components/ui";
import { aboutLead, facts, sections } from "@/data/profile";

export function About() {
  return (
    <Section info={sections.about}>
      <Row>
        <div className="grid gap-12 md:grid-cols-9 md:gap-x-8" data-reveal>
          <div className="md:col-span-5">
            <p className="t-lead">{aboutLead}</p>
          </div>
          <dl className="md:col-span-4" aria-label="At a glance">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-line py-3.5 first:border-line-strong">
                <dt className="t-label">{f.label}</dt>
                <dd className="mt-0.5 text-[0.9375rem] text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Row>
    </Section>
  );
}
