import { DateRail, Row, Section } from "@/components/ui";
import { education, experience, sections } from "@/data/profile";

export function Experience() {
  return (
    <Section info={sections.experience}>
      {experience.map((e) => (
        <Row
          key={e.role}
          className={`border-t pt-8 pb-14 ${e.primary ? "border-line-strong" : "border-line"}`}
          rail={<DateRail date={`${e.period.start} — ${e.period.end}`} caption={e.period.length} />}
        >
          <div data-reveal>
            <h3 className={e.primary ? "t-h3" : "text-xl font-semibold tracking-tight"}>{e.role}</h3>
            <p className="mt-1.5 text-[1.0625rem] text-fg">
              {e.company} <span className="text-fg-3">· {e.org}</span>
            </p>
            <p className="t-body mt-5 max-w-[42rem] text-fg">{e.summary}</p>
            <ul className="mt-5 max-w-[42rem] space-y-2.5">
              {e.points.map((pt) => (
                <li key={pt} className="grid grid-cols-[1.25rem_1fr] text-[0.9375rem] leading-relaxed text-fg-2">
                  <span aria-hidden className="text-fg-3">
                    –
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[0.8125rem] text-fg-3">{e.tech.join(" · ")}</p>
          </div>
        </Row>
      ))}

      <Row className="border-t border-line pt-8" rail={<DateRail date={education.year} caption="Education" />}>
        <div data-reveal>
          <h3 className="text-xl font-semibold tracking-tight">{education.degree}</h3>
          <p className="mt-1.5 text-[1.0625rem] text-fg">{education.school}</p>
          <p className="t-label mt-4">Certification: {education.certifications.join(", ")}</p>
        </div>
      </Row>
    </Section>
  );
}
