import { Row, Section } from "@/components/ui";
import { coreCapabilities, sections, toolkit } from "@/data/profile";

const toolCount = toolkit.reduce((n, g) => n + g.primary.length + g.rest.length, 0);

export function Capabilities() {
  return (
    <Section info={sections.capabilities}>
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
        <Toolkit />
      </Row>
    </Section>
  );
}

/** The full toolkit, collapsed by default with a native <details>. */
function Toolkit() {
  return (
    <details className="group border-y border-line" data-reveal>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-[1.0625rem] font-medium text-fg">Full toolkit</span>
          <span className="t-label block">
            {toolkit.length} areas · {toolCount} tools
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
  );
}
