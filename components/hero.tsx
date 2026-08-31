import { Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { DumSchema } from '@/components/dum-schema';
import { hero, site } from '@/lib/site';

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 plan-grid" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px branch-rule" aria-hidden />

      <div className="shell relative grid gap-14 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 lg:py-24">
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line-strong" />
              <span className="rail-label">{hero.label}</span>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-7 max-w-[15ch] font-display text-[clamp(2.6rem,6.2vw,4.6rem)] font-bold leading-[1.02] tracking-tightest text-balance">
              {hero.titleA}{' '}
              <span className="relative whitespace-nowrap">
                {hero.titleB}
                <span
                  className="absolute inset-x-0 -bottom-1 h-[3px] branch-rule"
                  aria-hidden
                />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-7 max-w-[46ch] text-[17px] leading-relaxed text-ink-soft text-pretty">
              {hero.lead}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" variant="signal">
                <a href={`tel:${site.phoneHref}`}>
                  <Phone className="h-[18px] w-[18px]" aria-hidden />
                  {site.phone}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#sluzby">{hero.ctaSecondary}</a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-line pt-5">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-rail text-ink-muted">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {site.area}
              </span>
              {hero.notes.map((note) => (
                <span
                  key={note}
                  className="font-mono text-[11px] uppercase tracking-rail text-ink-muted"
                >
                  {note}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={24}>
          <DumSchema />
        </Reveal>
      </div>
    </section>
  );
}
