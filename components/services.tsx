import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { branches, sections, services, type Branch } from '@/lib/site';
import { cn } from '@/lib/utils';

function BranchBlock({ id }: { id: Branch }) {
  const branch = branches.find((b) => b.id === id)!;
  const items = services.filter((s) => s.branch === id);
  const warm = id === 'teplo';

  return (
    <div className="border-t border-line pt-12 first:border-t-0 first:pt-0">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-14">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-3">
              <span className={cn('h-2.5 w-2.5', warm ? 'bg-signal' : 'bg-steel')} />
              <span className="rail-label">{branch.label}</span>
            </div>
            <h3 className="mt-5 max-w-[16ch] font-display text-[clamp(1.6rem,2.8vw,2.3rem)] font-bold leading-[1.05] tracking-tightest text-balance">
              {branch.title}
            </h3>
            <p className="mt-4 max-w-[42ch] leading-relaxed text-ink-soft text-pretty">
              {branch.lead}
            </p>
          </div>
        </Reveal>

        <RevealGroup className="grid gap-px bg-line-strong sm:grid-cols-2">
          {items.map((service, i) => (
            <RevealItem
              key={service.id}
              as="article"
              className={cn(
                'bg-paper p-7 lg:p-8',
                // lichý počet: poslední karta zabere celou šířku, ať nezůstane díra
                i === items.length - 1 && items.length % 2 === 1
                  ? 'sm:col-span-2'
                  : '',
              )}
            >
              <span
                className={cn(
                  'block h-px w-10',
                  warm ? 'bg-signal' : 'bg-steel',
                )}
              />
              <h4 className="mt-5 font-display text-[19px] font-bold leading-[1.15] tracking-tightest">
                {service.title}
              </h4>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft text-pretty">
                {service.lead}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-[14px] leading-snug text-ink-muted"
                  >
                    <span
                      className={cn(
                        'mt-[9px] h-px w-3 shrink-0',
                        warm ? 'bg-signal' : 'bg-steel',
                      )}
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="sluzby" className="border-t border-line bg-paper py-20 lg:py-28">
      <div className="shell">
        <div className="max-w-3xl">
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-line-strong" />
              <span className="rail-label">{sections.sluzby.label}</span>
            </div>
            <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.02] tracking-tightest text-balance">
              {sections.sluzby.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[46ch] leading-relaxed text-ink-soft text-pretty">
              {sections.sluzby.lead}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-12 lg:mt-20 lg:space-y-16">
          {branches.map((b) => (
            <BranchBlock key={b.id} id={b.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
