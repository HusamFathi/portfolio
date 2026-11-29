import { SystemDiagram } from "@/components/SystemDiagram";
import { Arrow, Ext, Row, Section } from "@/components/ui";
import { pad2 } from "@/lib/format";
import { moreWork, profile, projects, sections, type Project, type SmallProject } from "@/data/profile";

export function Work() {
  return (
    <Section info={sections.work}>
      {projects.map((p, i) => (
        <ProjectArticle key={p.name} project={p} number={i + 1} last={i === projects.length - 1} />
      ))}
      <AlsoShipped />
    </Section>
  );
}

function ProjectArticle({ project: p, number, last }: { project: Project; number: number; last: boolean }) {
  const titleId = `p-${pad2(number)}`;
  return (
    <article
      aria-labelledby={titleId}
      className={`grid gap-y-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-x-8 lg:pt-12 ${last ? "" : "pb-20 lg:pb-28"}`}
    >
      <div className="min-w-0 lg:col-span-9 lg:col-start-4 lg:row-start-1" data-reveal>
        <h3 id={titleId} className="t-title">
          {p.name}
        </h3>
        <p className="mt-3 text-lg text-fg-2">{p.kind}</p>
        <p className="t-lead mt-8 max-w-[44rem] text-balance">{p.outcome}</p>

        <div className="mt-10 lg:mt-12">
          <SystemDiagram diagram={p.diagram} name={p.name} />
        </div>

        <p className="t-body mt-10 max-w-[42rem]">{p.summary}</p>

        <h4 className="t-label mt-10">What I built</h4>
        <ol className="mt-3 grid md:grid-cols-2 md:gap-x-8">
          {p.built.map((b, i) => (
            <li key={b} className="grid grid-cols-[2.25rem_1fr] border-t border-line py-4">
              <span className="t-meta leading-6">{pad2(i + 1)}</span>
              <span className="text-[0.9375rem] leading-relaxed text-fg-2">{b}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Metadata rail */}
      <dl
        className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 text-[0.9375rem] lg:sticky lg:top-24 lg:col-span-3 lg:row-start-1 lg:block lg:space-y-5 lg:self-start lg:border-0 lg:pt-0"
        data-reveal
      >
        <div>
          <dt className="t-label">Project</dt>
          <dd className="t-meta mt-1 text-fg-2">
            {pad2(number)} / {pad2(projects.length)}
          </dd>
        </div>
        <div>
          <dt className="t-label">Role</dt>
          <dd className="mt-1 text-fg">{p.role}</dd>
        </div>
        <div>
          <dt className="t-label">Period</dt>
          <dd className="mt-1 font-mono text-[0.8125rem] text-fg-2">{p.period}</dd>
        </div>
        <div>
          <dt className="t-label">Platforms</dt>
          <dd className="mt-1 text-fg-2">
            {p.surfaces.map((s) => (
              <span key={s} className="block">
                {s}
              </span>
            ))}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="t-label">Stack</dt>
          <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-[0.8125rem] leading-relaxed text-fg-2">
            {p.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </dd>
        </div>
        {p.links.length > 0 && (
          <div className="col-span-2">
            <dt className="t-label">Links</dt>
            <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
              {p.links.map((l) => (
                <Ext key={l.url} href={l.url} className="u-link text-fg" label={`${p.name} on ${l.label}`}>
                  {l.label} <Arrow className="text-fg-3" />
                </Ext>
              ))}
            </dd>
          </div>
        )}
      </dl>
    </article>
  );
}

function AlsoShipped() {
  return (
    <Row
      className="mt-24 border-t border-line pt-10"
      rail={
        <div data-reveal>
          <h3 className="text-[1.0625rem] font-medium text-fg">Also shipped</h3>
          <p className="t-label mt-1">Smaller apps on Google Play.</p>
        </div>
      }
    >
      <ul data-reveal>
        {moreWork.map((w) => (
          <li key={w.name}>
            <SmallProjectRow work={w} />
          </li>
        ))}
      </ul>
      <p className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2" data-reveal>
        <span className="t-label">Google Play developer accounts</span>
        {profile.playAccounts.map((a) => (
          <Ext
            key={a.label}
            href={a.url}
            className="u-link inline-block py-1 font-mono text-[0.8125rem] text-fg-2 hover:text-fg"
            label={`${a.label} on Google Play`}
          >
            {a.label} <Arrow />
          </Ext>
        ))}
      </p>
    </Row>
  );
}

function SmallProjectRow({ work: w }: { work: SmallProject }) {
  const cls = "grid gap-y-1 border-b border-line py-4 sm:grid-cols-9 sm:gap-x-6";
  const inner = (
    <>
      <span className="font-medium text-fg transition-colors group-hover:text-accent sm:col-span-3">{w.name}</span>
      <span className="t-small sm:col-span-4">{w.description}</span>
      <span className="t-label flex items-baseline justify-between gap-3 sm:col-span-2 sm:justify-end sm:text-right">
        {w.meta}
        {w.url && <Arrow className="text-fg-2" />}
      </span>
    </>
  );
  return w.url ? (
    <Ext href={w.url} className={`group ${cls}`}>
      {inner}
    </Ext>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
