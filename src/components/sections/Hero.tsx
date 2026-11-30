import Image from "next/image";
import { LocalTime } from "@/components/LocalTime";
import { now, profile, sections } from "@/data/profile";

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="container-x pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20">
        <div className="rise flex items-center justify-between gap-4">
          <p className="t-label flex items-center gap-2.5">
            <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>
              {profile.status.short}
              <span className="hidden sm:inline">{profile.status.more}</span>
            </span>
          </p>
          <p className="t-meta shrink-0">
            {profile.location} · {profile.utcOffset} ·{" "}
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

        <div
          className="rise mt-10 grid gap-y-10 border-t border-line pt-8 lg:mt-14 lg:grid-cols-12 lg:gap-x-8"
          style={{ animationDelay: "180ms" }}
        >
          {/* Photo */}
          {/* Pull the intro closer when stacked: 24px instead of the grid's 40px row gap. */}
          <div className="-mb-4 lg:col-span-3 lg:mb-0">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={460}
              height={460}
              priority
              className="size-24 rounded-full border border-line object-cover sm:size-28 lg:size-36"
            />
          </div>

          {/* Intro + actions */}
          <div className="lg:col-span-5">
            <p className="t-lead text-fg-2">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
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
          <div className="lg:col-span-4">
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
