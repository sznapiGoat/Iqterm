import { Check } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { doklady, identity, sections, site } from '@/lib/site';

/**
 * Vlevo jeden list s údaji o firmě jako hlavička protokolu, vpravo seznam
 * dokladů, které zákazník dostane. Prázdné údaje se nevypisují.
 */
export function Firma() {
  const rows = identity.filter((row) => row.value);

  return (
    <section
      id="firma"
      className="scroll-mt-16 border-t border-line bg-paper-deep/50 py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="shell">
        <SectionHead title={sections.firma.title} lead={sections.firma.lead} />

        <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <div className="border border-ink bg-paper">
              <p className="border-b border-ink px-6 py-3 font-mono text-[12px] text-ink-muted">
                {sections.firma.udajeLabel}
              </p>
              <dl>
                <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 border-b border-line px-6 py-4">
                  <dt className="font-mono text-[12px] leading-6 text-ink-muted">
                    {sections.firma.nazevLabel}
                  </dt>
                  <dd className="font-display text-[17px] font-bold tracking-tightest">
                    {site.name}
                  </dd>
                </div>
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 border-b border-line px-6 py-4"
                  >
                    <dt className="font-mono text-[12px] leading-6 text-ink-muted">
                      {row.label}
                    </dt>
                    <dd className="text-[15px] leading-6 text-ink-soft">
                      {row.value}
                    </dd>
                  </div>
                ))}
                <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 px-6 py-4">
                  <dt className="font-mono text-[12px] leading-6 text-ink-muted">
                    {sections.firma.siteLabel}
                  </dt>
                  <dd className="-my-2.5 flex flex-wrap gap-x-4 text-[15px] leading-6">
                    <a
                      href={site.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center text-steel underline underline-offset-4 hover:text-ink"
                    >
                      Facebook
                    </a>
                    <a
                      href={site.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center text-steel underline underline-offset-4 hover:text-ink"
                    >
                      Instagram
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="border-b-2 border-ink pb-4 font-display text-[20px] font-bold tracking-tightest">
              {sections.firma.dokladyTitle}
            </h3>
            <ul className="mt-8 space-y-8">
              {doklady.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <Check
                    className="mt-1 h-5 w-5 shrink-0 text-steel"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <div>
                    <p className="font-display text-[18px] font-bold leading-[1.2] tracking-tightest">
                      {item.title}
                    </p>
                    <p className="mt-2 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft text-pretty">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
