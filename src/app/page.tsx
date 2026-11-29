import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { CopyEmail } from "@/components/CopyEmail";
import { LocalTime } from "@/components/LocalTime";
import { Nav } from "@/components/Nav";
import { RevealObserver } from "@/components/Reveal";
import {
  about,
  coreCapabilities,
  education,
  experience,
  facts,
  moreWork,
  now,
  profile,
  projects,
  toolkit,
  type Diagram,
  type Shot,
  yearsShipping,
} from "@/data/profile";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const isDev = process.env.NODE_ENV === "development";
const toolkitCount = toolkit.reduce((n, g) => n + g.primary.length + g.rest.length, 0);

function Ext({ href, children, className = "", label }: { href: string; children: ReactNode; className?: string; label?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {children}
    </a>
  );
}

/* The page runs on one grid: a 3-column rail for labels & metadata, 9 columns for content. */
function Row({ rail, children, className = "" }: { rail?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-y-4 lg:grid-cols-12 lg:gap-x-8 ${className}`}>
      {rail && <div className="lg:col-span-3">{rail}</div>}
      <div className={`lg:col-span-9 ${rail ? "" : "lg:col-start-4"}`}>{children}</div>
    </div>
  );
}

function Section({
  id,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="container-x py-20 sm:py-24 lg:py-28">
        <header className="grid gap-y-3 lg:grid-cols-12 lg:gap-x-8" data-reveal>
          <p className="t-label lg:col-span-3 lg:pt-2">{label}</p>
          <div className="lg:col-span-9">
            <h2 id={`${id}-title`} className="t-h2 max-w-[24ch] text-balance">
              {title}
            </h2>
            {intro && <p className="t-body mt-4 max-w-[40rem]">{intro}</p>}
          </div>
        </header>
        <div className="mt-12 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}

/* ───────── Diagrams: the form follows the system ───────── */

function SystemDiagram({ diagram, name }: { diagram: Diagram; name: string }) {
  const frame = "rounded-[6px] border border-line bg-raised";
  const caption = (
    <figcaption className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
      <span className="t-label">{diagram.type === "layers" ? "Architecture" : "Event flow"}</span>
      <span className="t-meta">{diagram.type === "layers" ? "request path, top to bottom" : "per incoming event"}</span>
    </figcaption>
  );

  if (diagram.type === "layers") {
    return (
      <figure className={frame} aria-label={`${name} architecture`}>
        {caption}
        <ol className="relative px-4 py-4 sm:px-5">
          <span aria-hidden className="trace absolute bottom-7 left-[calc(1rem+3px)] top-7 w-px bg-line-strong sm:left-[calc(1.25rem+5.75rem)]" />
          {diagram.layers.map((l) => (
            <li key={l.layer} className="relative py-2 pl-6 sm:min-h-11 sm:pl-[6.75rem]">
              <span className="t-meta mb-1.5 block sm:absolute sm:left-0 sm:top-1/2 sm:mb-0 sm:-translate-y-1/2">{l.layer}</span>
              <span
                aria-hidden
                className="absolute left-0 top-[0.95rem] h-[7px] w-[7px] rounded-full border border-fg-3 bg-raised sm:left-[calc(5.75rem-3px)] sm:top-1/2 sm:-translate-y-1/2"
              />
              <span className="flex flex-wrap items-center gap-1.5">
                {l.nodes.map((n) => (
                  <span key={n} className="rounded-[3px] border border-line-strong bg-bg px-2 py-1 font-mono text-xs text-fg-2">
                    {n}
                  </span>
                ))}
                {l.note && <span className="t-meta text-accent">← {l.note}</span>}
              </span>
            </li>
          ))}
        </ol>
      </figure>
    );
  }

  return (
    <figure className={frame} aria-label={`${name} event flow`}>
      {caption}
      <ol className="relative px-4 py-4 sm:px-5 lg:grid lg:grid-cols-6 lg:py-6">
        {/* vertical connector (mobile/tablet) */}
        <span aria-hidden className="trace absolute bottom-7 left-[calc(1rem+3px)] top-7 w-px bg-line-strong sm:left-[calc(1.25rem+3px)] lg:hidden" />
        {/* horizontal connector (desktop) */}
        <span aria-hidden className="trace-x absolute left-5 right-5 top-[3.85rem] hidden h-px bg-line-strong lg:block" />
        {diagram.steps.map((s, i) => (
          <li
            key={s.step}
            className="relative flex flex-wrap items-center gap-x-3 py-1.5 pl-6 lg:block lg:py-0 lg:pl-0 lg:pr-3"
            style={{ "--i": i } as CSSProperties}
          >
            <span aria-hidden className="absolute left-0 top-[1.05rem] h-[7px] w-[7px] rounded-full border border-fg-3 bg-raised lg:hidden" />
            <span className="t-meta w-[5.5rem] shrink-0 lg:block lg:w-auto">
              <span className="text-fg-3">{String(i + 1).padStart(2, "0")}</span> {s.step}
            </span>
            <span className="step relative inline-block whitespace-nowrap rounded-[3px] border bg-raised px-2 py-1.5 font-mono text-xs lg:mt-2.5">
              {s.node}
            </span>
            {s.note && (
              <span className={`t-meta basis-full pl-[6.25rem] lg:mt-2 lg:block lg:pl-0 ${s.key ? "text-accent" : ""}`}>{s.note}</span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

/* ───────── App screenshots: checked at build time, so a missing file never ships a broken image ───────── */

function ProjectShots({ shots, name }: { shots: Shot[]; name: string }) {
  const present = shots.filter((s) => existsSync(join(process.cwd(), "public", s.src)));
  const missing = shots.filter((s) => !present.includes(s));
  if (present.length === 0 && !isDev) return null;

  return (
    <div
      role="group"
      aria-label={`${name} screenshots`}
      tabIndex={0}
      className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0"
    >
      {present.map((s) => (
        <div key={s.src} className="relative aspect-[9/19.5] w-[62%] shrink-0 snap-start overflow-hidden rounded-[6px] border border-line bg-raised sm:w-auto">
          <Image src={`${basePath}${s.src}`} alt={s.alt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 62vw" className="object-cover object-top" />
        </div>
      ))}
      {isDev &&
        missing.map((s) => (
          <div
            key={s.src}
            className="flex aspect-[9/19.5] w-[62%] shrink-0 snap-start items-center justify-center rounded-[6px] border border-dashed border-line-strong p-4 text-center sm:w-auto"
          >
            <span className="t-meta">
              dev only — add
              <br />
              public{s.src}
            </span>
          </div>
        ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <RevealObserver />

      <main id="top" className="flex-1">
        {/* ───────── Hero ───────── */}
        <section aria-labelledby="hero-title">
          <div className="container-x pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20">
            <div className="rise flex items-center justify-between gap-4">
              <p className="t-label flex items-center gap-2.5">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                  Open to full-time roles<span className="hidden sm:inline"> — remote welcome, part-time and freelance too</span>
                </span>
              </p>
              <p className="t-meta shrink-0">
                {profile.location} · UTC+2 ·{" "}
                <span className="text-fg-2">
                  <LocalTime timeZone={profile.timeZone} />
                </span>
              </p>
            </div>
            <div aria-hidden className="draw-line mt-4 h-px bg-line" />

            <h1
              id="hero-title"
              className="rise t-display mt-12 max-w-[18ch] text-balance sm:mt-16 lg:mt-20"
              style={{ animationDelay: "80ms" }}
            >
              {profile.headline}
              <span className="t-sub mt-5 block text-pretty text-fg-3">
                {profile.greetingName}, <span className="whitespace-nowrap">{profile.title.toLowerCase()}.</span>
              </span>
            </h1>

            <div className="rise mt-10 grid gap-y-10 border-t border-line pt-8 lg:mt-14 lg:grid-cols-12 lg:gap-x-8" style={{ animationDelay: "180ms" }}>
              {/* Intro + actions */}
              <div className="lg:col-span-5 lg:col-start-4">
                <p className="t-lead text-fg-2">{profile.intro}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a
                    href="#work"
                    className="group inline-flex h-11 items-center gap-2 rounded-[4px] bg-fg px-5 text-[0.9375rem] font-medium text-bg transition-colors hover:bg-accent"
                  >
                    See selected work
                    <span aria-hidden className="transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
                  </a>
                  <a href={profile.resume} target="_blank" rel="noopener" className="u-link text-[0.9375rem] text-fg">
                    Résumé <span className="text-fg-3">PDF</span>
                  </a>
                </div>
              </div>

              {/* Now */}
              <div className="lg:col-span-4">
                <p className="t-label">Now</p>
                <ul className="mt-2">
                  {now.map((n, i) => (
                    <li key={n.what} className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-0">
                      <span>
                        <span className={i === 0 ? "block text-[1.0625rem] font-medium text-fg" : "block text-[0.9375rem] text-fg-2"}>{n.what}</span>
                        <span className="t-label block">{n.where}</span>
                      </span>
                      <span className="t-meta shrink-0">since {n.since}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Work ───────── */}
        <Section
          id="work"
          label="Selected work"
          title="Two products I designed, built and run on my own."
          intro="Mobile app, web front end, backend and infrastructure — each one a solo, end-to-end build."
        >
          {projects.map((p, idx) => (
            <article
              key={p.name}
              aria-labelledby={`p-${p.index}`}
              className={`grid gap-y-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-x-8 lg:pt-12 ${
                idx < projects.length - 1 ? "pb-20 lg:pb-28" : ""
              }`}
            >
              <div className="min-w-0 lg:col-span-9 lg:col-start-4 lg:row-start-1" data-reveal>
                <h3
                  id={`p-${p.index}`}
                  className="t-title"
                >
                  {p.name}
                </h3>
                <p className="mt-3 text-lg text-fg-2">{p.kind}</p>
                <p className="t-lead mt-8 max-w-[44rem] text-balance">{p.outcome}</p>

                {/* The evidence: the shipped app, then the system that runs it */}
                <div className="mt-10 space-y-4 lg:mt-12">
                  <ProjectShots shots={p.shots} name={p.name} />
                  <SystemDiagram diagram={p.diagram} name={p.name} />
                </div>

                <p className="t-body mt-10 max-w-[42rem]">{p.summary}</p>

                <h4 className="t-label mt-10">What I built</h4>
                <ol className="mt-3 grid md:grid-cols-2 md:gap-x-8">
                  {p.built.map((b, i) => (
                    <li key={b} className="grid grid-cols-[2.25rem_1fr] border-t border-line py-4">
                      <span className="t-meta leading-6">{String(i + 1).padStart(2, "0")}</span>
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
                    {p.index} / {String(projects.length).padStart(2, "0")}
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
                          {l.label} <span aria-hidden className="arrow text-fg-3">↗</span>
                        </Ext>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </article>
          ))}

          {/* Smaller work */}
          <Row
            className="mt-24 border-t border-line pt-10"
            rail={
              <div data-reveal>
                <h3 className="text-[1.0625rem] font-medium text-fg">Also shipped</h3>
                <p className="t-label mt-1">Smaller apps on Google Play and a side venture.</p>
              </div>
            }
          >
            <ul data-reveal>
              {moreWork.map((w) => {
                const inner = (
                  <>
                    <span className="font-medium text-fg transition-colors group-hover:text-accent sm:col-span-3">{w.name}</span>
                    <span className="t-small sm:col-span-4">{w.description}</span>
                    <span className="t-label flex items-baseline justify-between gap-3 sm:col-span-2 sm:justify-end sm:text-right">
                      {w.meta}
                      {w.url && <span aria-hidden className="arrow text-fg-2">↗</span>}
                    </span>
                  </>
                );
                const cls = "grid gap-y-1 border-b border-line py-4 sm:grid-cols-9 sm:gap-x-6";
                return (
                  <li key={w.name}>
                    {w.url ? (
                      <Ext href={w.url} className={`group ${cls}`}>
                        {inner}
                      </Ext>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2" data-reveal>
              <span className="t-label">Google Play developer accounts</span>
              {profile.playAccounts.map((a) => (
                <Ext key={a.name} href={a.url} className="u-link inline-block py-1 font-mono text-[0.8125rem] text-fg-2 hover:text-fg" label={`${a.name} on Google Play`}>
                  {a.name} <span aria-hidden className="arrow">↗</span>
                </Ext>
              ))}
            </p>
          </Row>
        </Section>

        {/* ───────── Experience (+ education) ───────── */}
        <Section id="experience" label="Experience" title={`${yearsShipping} years of shipping, in-house and freelance.`}>
          {experience.map((e) => (
            <Row
              key={e.role}
              className={`border-t pt-8 pb-14 ${e.primary ? "border-line-strong" : "border-line"}`}
              rail={
                <div className="flex items-baseline gap-3 lg:block" data-reveal>
                  <p className="font-mono text-[0.8125rem] text-fg">
                    {e.period.start} — {e.period.end}
                  </p>
                  <p className="t-meta lg:mt-1">{e.period.length}</p>
                </div>
              }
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
                      <span aria-hidden className="text-fg-3">–</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-mono text-[0.8125rem] text-fg-3">{e.tech.join(" · ")}</p>
              </div>
            </Row>
          ))}

          <Row
            className="border-t border-line pt-8"
            rail={
              <div className="flex items-baseline gap-3 lg:block" data-reveal>
                <p className="font-mono text-[0.8125rem] text-fg">{education.year}</p>
                <p className="t-meta lg:mt-1">Education</p>
              </div>
            }
          >
            <div data-reveal>
              <h3 className="text-xl font-semibold tracking-tight">{education.degree}</h3>
              <p className="mt-1.5 text-[1.0625rem] text-fg">{education.school}</p>
              <p className="t-label mt-4">Certification: {education.certifications.join(", ")}</p>
            </div>
          </Row>
        </Section>

        {/* ───────── About ───────── */}
        <Section id="about" label="About" title={about.heading}>
          <Row>
            <div className="grid gap-12 md:grid-cols-9 md:gap-x-8" data-reveal>
              <div className="md:col-span-5">
                <p className="t-lead">{about.lead}</p>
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

        {/* ───────── Capabilities ───────── */}
        <Section
          id="capabilities"
          label="Capabilities"
          title="Strongest in mobile, backend and AI automation."
          intro="Four areas I work in every day. The full toolkit is folded away below for anyone who wants the detail."
        >
          <Row>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4" data-reveal>
              {coreCapabilities.map((c) => (
                <div key={c.area} className="border-t border-line-strong pt-5">
                  <p className="t-label">{c.area}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{c.lead}</h3>
                  <p className="t-small mt-2">{c.description}</p>
                </div>
              ))}
            </div>
          </Row>

          <Row className="mt-16">
            <details className="group border-y border-line" data-reveal>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-[1.0625rem] font-medium text-fg">Full toolkit</span>
                  <span className="t-label block">
                    {toolkit.length} areas · {toolkitCount} tools
                  </span>
                </span>
                <span className="inline-flex items-center gap-3 text-[0.9375rem] text-fg-2 transition-colors group-hover:text-fg">
                  <span className="group-open:hidden">Show</span>
                  <span className="hidden group-open:inline">Hide</span>
                  <span aria-hidden className="text-lg leading-none transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="t-label pb-4">Main tools first, then supporting tools after the “also” marker.</p>
              <dl>
                {toolkit.map((g) => (
                  <div key={g.group} className="grid gap-y-1 border-t border-line py-3.5 sm:grid-cols-9 sm:gap-x-6">
                    <dt className="t-label sm:col-span-2">{g.group}</dt>
                    <dd className="text-[0.9375rem] leading-relaxed sm:col-span-7">
                      {g.primary.map((t) => (
                        <span key={t} className="mr-4 inline-block text-fg">
                          {t}
                        </span>
                      ))}
                      {g.rest.length > 0 && <span className="t-meta mr-3 inline-block">also</span>}
                      {g.rest.map((t) => (
                        <span key={t} className="mr-4 inline-block text-fg-2">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </details>
          </Row>
        </Section>

        {/* ───────── Contact ───────── */}
        <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
          <div className="container-x py-24 sm:py-28 lg:py-32">
            <Row rail={<p className="t-label lg:pt-4">Contact</p>}>
              <div data-reveal>
                <h2
                  id="contact-title"
                  className="t-title max-w-[16ch] text-balance"
                >
                  Hiring a mobile or full-stack engineer?
                </h2>
                <p className="t-lead mt-6 max-w-[36rem] text-fg-2">
                  I’m looking for a full-time role in mobile, backend or AI integration. Remote, part-time and freelance
                  work are welcome too.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="t-sub u-link break-all text-fg hover:text-accent"
                  >
                    {profile.email}
                  </a>
                  <CopyEmail email={profile.email} />
                </div>
              </div>

              <ul className="mt-14 grid gap-x-10 sm:grid-cols-2" data-reveal>
                {[
                  { label: "LinkedIn", value: "husam-f-alqidray", href: profile.links.linkedin, icon: "↗" },
                  { label: "Résumé", value: "PDF, 2026", href: profile.resume, icon: "↓" },
                  { label: "GitHub", value: "HusamFathi", href: profile.links.github, icon: "↗" },
                  { label: "Phone", value: profile.phoneDisplay, href: `tel:${profile.phone}`, icon: "" },
                ].map((c) => {
                  const external = c.href.startsWith("http") || c.href.endsWith(".pdf");
                  return (
                    <li key={c.label} className="border-t border-line">
                      <a
                        href={c.href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group grid grid-cols-[6.5rem_1fr_auto] items-baseline gap-3 py-3.5"
                      >
                        <span className="t-label">{c.label}</span>
                        <span className="text-[0.9375rem] text-fg-2 transition-colors group-hover:text-fg">{c.value}</span>
                        <span aria-hidden className="arrow text-fg-3">
                          {c.icon}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2" data-reveal>
                <span className="t-label">Freelance profiles</span>
                <Ext href={profile.links.fiverr} className="u-link text-[0.9375rem] text-fg-2 hover:text-fg" label="Fiverr profile">
                  Fiverr <span aria-hidden className="arrow text-fg-3">↗</span>
                </Ext>
                <Ext href={profile.links.freelancer} className="u-link text-[0.9375rem] text-fg-2 hover:text-fg" label="Freelancer.com profile">
                  Freelancer.com <span aria-hidden className="arrow text-fg-3">↗</span>
                </Ext>
              </p>
            </Row>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-8">
          <p className="t-label">© 2026 {profile.name}</p>
          <a href="#top" className="t-label u-link inline-block py-1.5 hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
