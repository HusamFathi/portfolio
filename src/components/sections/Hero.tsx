import Image from "next/image";
import { LocalTime } from "@/components/LocalTime";
import { now, profile, sections } from "@/data/profile";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate">
      <div aria-hidden className="hero-glow" />
      <div className="container-x pt-20 pb-16 sm:pt-24 lg:pb-20">
        <div className="rise flex items-center justify-between gap-4">
          <p className="t-label flex items-center gap-2.5">
            <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>
              {profile.status.short}
              <span className="hidden sm:inline">{profile.status.more}</span>
            </span>
          </p>
          <p className="t-meta shrink-0">
            {/* Reads "14:05 in Libya · UTC+2". The offset is dropped on phones so the line fits; "in Libya" keeps the time from reading as the visitor's own. */}
            <LocalTime timeZone={profile.timeZone} />
            {profile.location}
            <span className="hidden sm:inline"> · {profile.utcOffset}</span>
          </p>
        </div>
        <div aria-hidden className="draw-line mt-4 h-px bg-gradient-to-r from-accent via-line-strong to-line" />

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-9">
            {/* Who: photo, name and title, kept at the top so they show without scrolling */}
            <div className="rise mt-8 flex items-center gap-4 sm:gap-5" style={{ animationDelay: "40ms" }}>
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={460}
                height={460}
                priority
                className="size-16 shrink-0 rounded-full border-2 border-accent object-cover sm:size-20 lg:size-24"
              />
              <p>
                <span className="block text-[1.0625rem] font-medium text-fg sm:text-xl">{profile.name}</span>
                <span className="t-label mt-0.5 block sm:text-base">{profile.title}</span>
              </p>
            </div>

            <h1
              id="hero-title"
              className="rise t-display mt-6 max-w-[18ch] text-balance"
              style={{ animationDelay: "80ms" }}
            >
              {profile.headline}
            </h1>
          </div>

          {/* Desktop: calls to action fill the space beside the headline. Phones keep them under the intro. */}
          <div
            className="rise hidden lg:col-span-3 lg:flex lg:flex-col lg:justify-end lg:gap-3"
            style={{ animationDelay: "140ms" }}
          >
            <a
              href={`#${sections.contact.id}`}
              className="group inline-flex h-12 items-center justify-between gap-2 rounded-[4px] bg-fg px-5 text-[0.9375rem] font-medium text-bg transition-colors hover:bg-accent"
            >
              Hire me
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <a
              href={`#${sections.work.id}`}
              className="group inline-flex h-12 items-center justify-between gap-2 rounded-[4px] border border-line-strong px-5 text-[0.9375rem] font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              See selected work
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener"
              className="u-link mt-1 self-start text-[0.9375rem] text-fg"
            >
              Résumé <span className="text-fg-3">PDF</span>
            </a>
          </div>
        </div>

        <div
          className="rise mt-8 grid gap-y-10 border-t border-line pt-6 lg:grid-cols-12 lg:gap-x-8"
          style={{ animationDelay: "180ms" }}
        >
          {/* Intro + actions */}
          <div className="lg:col-span-7">
            <p className="t-lead text-fg-2">{profile.intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 lg:hidden">
              <a
                href={`#${sections.work.id}`}
                className="group inline-flex h-11 items-center gap-2 rounded-[4px] bg-fg px-5 text-[0.9375rem] font-medium text-bg transition-colors hover:bg-accent"
              >
                See selected work
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
              <a href={profile.resume} target="_blank" rel="noopener" className="u-link text-[0.9375rem] text-fg">
                Résumé <span className="text-fg-3">PDF</span>
              </a>
            </div>
          </div>

          {/* Now */}
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="t-label">Now</p>
            <ul className="mt-2">
              {now.map((n, i) => (
                <li
                  key={n.what}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-0"
                >
                  <span>
                    <span
                      className={
                        i === 0 ? "block text-[1.0625rem] font-medium text-fg" : "block text-[0.9375rem] text-fg-2"
                      }
                    >
                      {n.what}
                    </span>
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
  );
}
