import Image from 'next/image';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { DumSchema } from '@/components/dum-schema';
import { hero, photos, site } from '@/lib/site';

/**
 * Vlevo nadpis a telefon, vpravo skutečná fotka z montáže a přes její spodní
 * okraj řez domem: fotka dokládá, že to firma dělá, výkres ukazuje co všechno.
 */
export function Hero() {
  const photo = photos.find((p) => p.src === hero.photo)!;

  return (
    <section data-hero className="border-b border-line">
      <div className="shell grid gap-12 py-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-20">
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

        <div className="mx-auto w-full max-w-[34rem]">
          <Reveal delay={0.06}>
            {/* Popisek nad fotkou: spodní okraj fotky překrývá výkres. */}
            <figure className="flex flex-col-reverse">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-paper-deep">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 544px, calc(100vw - 2.5rem)"
                  className="object-cover object-[center_30%]"
                />
              </div>
              <figcaption className="mb-2 font-mono text-[12px] text-ink-muted">
                {photo.caption}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal
            delay={0.18}
            className="relative -mt-28 ml-auto w-[88%] sm:-mt-40 sm:w-[72%]"
          >
            <DumSchema compact />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
