import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { servis, site } from '@/lib/site';

export function Servis() {
  return (
    <section id="servis" className="border-t border-line bg-ink py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <SectionHead
            tone="dark"
            label={servis.label}
            title={servis.title}
            lead={servis.lead}
          />
          <Reveal delay={0.12}>
            <Button asChild size="lg" variant="signal">
              <a href={`tel:${site.phoneHref}`}>
                <Phone className="h-[18px] w-[18px]" aria-hidden />
                Objednat prohlídku
              </a>
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-px bg-paper/15 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {servis.items.map((item) => (
            <RevealItem key={item.title} as="article" className="bg-ink p-7">
              <h3 className="min-h-[3.2em] font-display text-[17px] font-bold leading-[1.2] tracking-tightest text-paper">
                {item.title}
              </h3>
              <p className="mt-4 border-t border-paper/15 pt-4 text-[14px] leading-relaxed text-paper/65 text-pretty">
                {item.text}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
