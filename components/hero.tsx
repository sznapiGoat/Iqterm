import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { DumSchema } from '@/components/dum-schema';
import { hero, site } from '@/lib/site';

export function Hero() {
  return (
    <section data-hero className="border-b border-line">
      <div className="shell grid gap-12 py-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-24">
        <div>
          <Reveal>
            <h1 className="max-w-[18ch] font-display text-[clamp(2.4rem,4.4vw,3.75rem)] font-bold leading-[1.02] tracking-tightest text-balance">
              {hero.title}
            </h1>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-7 max-w-[46ch] text-[17px] leading-relaxed text-ink-soft text-pretty">
              {hero.lead}
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" variant="signal">
                <a href={`tel:${site.phoneHref}`}>
                  <Phone className="h-[18px] w-[18px]" aria-hidden />
                  <span className="font-mono">{site.phone}</span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#sluzby">{hero.ctaSecondary}</a>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <DumSchema />
        </Reveal>
      </div>
    </section>
  );
}
