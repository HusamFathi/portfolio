import { CopyEmail } from "@/components/CopyEmail";
import { Arrow, Ext, Row } from "@/components/ui";
import { contactChannels, freelanceProfiles, profile, sections } from "@/data/profile";

const { id, label, title, intro } = sections.contact;

/* Contact breaks from the standard Section layout: the heading sits in the content column and is set larger. */
export function Contact() {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="container-x py-24 sm:py-28 lg:py-32">
        <Row rail={<p className="t-label lg:pt-4">{label}</p>}>
          <div data-reveal>
            <h2 id={`${id}-title`} className="t-title max-w-[16ch] text-balance">
              {title}
            </h2>
            <p className="t-lead mt-6 max-w-[36rem] text-fg-2">{intro}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
              <a href={`mailto:${profile.email}`} className="t-sub u-link break-all text-fg hover:text-accent">
                {profile.email}
              </a>
              <CopyEmail email={profile.email} />
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-line-strong px-3 font-mono text-xs text-fg-2 transition-colors hover:border-accent hover:text-accent"
              >
                WhatsApp
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>

          <ul className="mt-14 grid gap-x-10 sm:grid-cols-2" data-reveal>
            {contactChannels.map((c) => (
              <li key={c.label} className="border-t border-line">
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group grid grid-cols-[6.5rem_1fr_auto] items-baseline gap-3 py-3.5"
                >
                  <span className="t-label">{c.label}</span>
                  <span className="text-[0.9375rem] text-fg-2 transition-colors group-hover:text-fg">{c.value}</span>
                  <span aria-hidden className="arrow text-fg-3">
                    {c.icon}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2" data-reveal>
            <span className="t-label">Freelance profiles</span>
            {freelanceProfiles.map((f) => (
              <Ext
                key={f.url}
                href={f.url}
                className="u-link text-[0.9375rem] text-fg-2 hover:text-fg"
                label={f.ariaLabel}
              >
                {f.label} <Arrow className="text-fg-3" />
              </Ext>
            ))}
          </p>
        </Row>
      </div>
    </section>
  );
}
