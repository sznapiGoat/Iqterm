import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { priceGroups, priceFactors, sections, site } from '@/lib/site';

export function Cenik() {
  return (
    <section id="cenik" className="border-t border-line bg-paper py-20 lg:py-28">
      <div className="shell">
        <SectionHead
          label={sections.cenik.label}
          title={sections.cenik.title}
          lead={sections.cenik.lead}
        />

        {priceGroups.length ? (
          <RevealGroup className="mt-14 grid gap-px bg-line-strong lg:mt-16 lg:grid-cols-3">
            {priceGroups.map((group) => (
              <RevealItem key={group.title} as="article" className="bg-paper p-7 lg:p-9">
                <h3 className="font-display text-[19px] font-bold tracking-tightest">
                  {group.title}
                </h3>
                <p className="mt-5 flex items-baseline gap-2">
                  <span className="font-display text-[2.2rem] font-bold leading-none tracking-tightest text-signal">
                    {group.lead.price}
                  </span>
                  <span className="font-mono text-[12px] uppercase tracking-rail text-ink-muted">
                    {group.lead.unit}
                  </span>
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-rail text-ink-muted">
                  {group.lead.label}
                </p>
                <dl className="mt-6 divide-y divide-line border-t border-line">
                  {group.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-6 py-3"
                    >
                      <dt className="text-[14px] text-ink-soft">{row.label}</dt>
                      <dd className="font-mono text-[13px] text-ink">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-[13px] leading-relaxed text-ink-muted">
                  {group.note}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        ) : (
          <RevealGroup className="mt-14 grid gap-px bg-line-strong sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {priceFactors.map((factor) => (
              <RevealItem key={factor.title} as="article" className="bg-paper p-7 lg:p-8">
                <h3 className="font-display text-[17px] font-bold leading-[1.2] tracking-tightest">
                  {factor.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-soft text-pretty">
                  {factor.text}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        )}

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[46ch] text-[15px] leading-relaxed text-ink-soft text-pretty">
              {sections.cenik.vyzva}
            </p>
            <Button asChild size="lg" variant="signal" className="shrink-0">
              <a href={`tel:${site.phoneHref}`}>
                <Phone className="h-[18px] w-[18px]" aria-hidden />
                {site.phone}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
