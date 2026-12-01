import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { priceGroups, priceFactors, sections, site } from '@/lib/site';

/**
 * Vlevo nadpis a telefon (na desktopu drží při scrollu), vpravo buď ceny,
 * nebo dokud nejsou, z čeho se cena skládá.
 */
export function Cenik() {
  return (
    <section
      id="cenik"
      className="scroll-mt-16 border-t border-line bg-paper py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="max-w-[16ch] font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.02] tracking-tightest text-balance">
            {sections.cenik.title}
          </h2>
          <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-ink-soft text-pretty">
            {sections.cenik.lead}
          </p>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-ink-soft text-pretty">
            {sections.cenik.vyzva}
          </p>
          <Button asChild size="lg" variant="signal" className="mt-8">
            <a href={`tel:${site.phoneHref}`}>
              <Phone className="h-[18px] w-[18px]" aria-hidden />
              <span className="font-mono">{site.phone}</span>
            </a>
          </Button>
        </Reveal>

        <Reveal delay={0.08}>
          {priceGroups.length ? (
            <div className="space-y-12">
              {priceGroups.map((group) => (
                <article key={group.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-2 border-ink pb-4">
                    <h3 className="font-display text-[20px] font-bold tracking-tightest">
                      {group.title}
                    </h3>
                    <p className="flex items-baseline gap-2">
                      <span className="text-[13px] text-ink-muted">{group.lead.label}</span>
                      <span className="font-mono text-[22px] text-ink">{group.lead.price}</span>
                      <span className="font-mono text-[13px] text-ink-muted">{group.lead.unit}</span>
                    </p>
                  </div>
                  <dl>
                    {group.rows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-6 border-b border-line py-3"
                      >
                        <dt className="text-[15px] text-ink-soft">{row.label}</dt>
                        <dd className="font-mono text-[14px] text-ink">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 text-[14px] leading-relaxed text-ink-muted">{group.note}</p>
                </article>
              ))}
            </div>
          ) : (
            <>
              <h3 className="border-b-2 border-ink pb-4 font-display text-[20px] font-bold tracking-tightest">
                {sections.cenik.faktoryTitle}
              </h3>
              <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
                {priceFactors.map((factor) => (
                  <div key={factor.title}>
                    <dt className="font-display text-[19px] font-bold leading-[1.2] tracking-tightest">
                      {factor.title}
                    </dt>
                    <dd className="mt-3 max-w-[40ch] text-[16px] leading-relaxed text-ink-soft text-pretty">
                      {factor.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </Reveal>
      </div>
    </section>
  );
}
