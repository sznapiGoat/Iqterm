import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { servis, site } from '@/lib/site';

const radek =
  'grid gap-2 border-t border-paper/15 py-6 md:grid-cols-[minmax(0,17rem)_minmax(0,11rem)_minmax(0,1fr)] md:gap-10';

/** Tabulka co / jak často / co se dělá. Na mobilu se řádek složí pod sebe. */
export function Servis() {
  return (
    <section
      id="servis"
      className="scroll-mt-16 border-t border-line bg-ink py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <SectionHead tone="dark" title={servis.title} lead={servis.lead} />
          <Reveal delay={0.12}>
            <Button asChild size="lg" variant="signal">
              <a href={`tel:${site.phoneHref}`}>
                <Phone className="h-[18px] w-[18px]" aria-hidden />
                <span className="font-mono">{site.phone}</span>
              </a>
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-14 lg:mt-16">
          <div
            className={`${radek} hidden font-mono text-[12px] text-paper/55 md:grid`}
            aria-hidden
          >
            <span>{servis.cols.what}</span>
            <span>{servis.cols.often}</span>
            <span>{servis.cols.why}</span>
          </div>
          <dl>
            {servis.items.map((item) => (
              <div key={item.title} className={radek}>
                <dt className="font-display text-[18px] font-bold leading-[1.2] tracking-tightest text-paper">
                  {item.title}
                </dt>
                <dd className="font-mono text-[14px] text-paper">
                  <span className="sr-only">{servis.cols.often}: </span>
                  {item.often}
                </dd>
                <dd className="max-w-[56ch] text-[15px] leading-relaxed text-paper/70 text-pretty">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
