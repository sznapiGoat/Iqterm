'use client';

import * as React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { sections, site } from '@/lib/site';

const pole =
  'w-full rounded-none border border-line-strong bg-paper px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-ink-muted/70 focus:border-ink';

export function Kontakt() {
  const [jmeno, setJmeno] = React.useState('');
  const [kontakt, setKontakt] = React.useState('');
  const [zprava, setZprava] = React.useState('');

  const mailto = React.useMemo(() => {
    const telo = [
      zprava,
      '',
      `Jméno: ${jmeno}`,
      `Telefon nebo e-mail: ${kontakt}`,
    ].join('\n');
    return `mailto:${site.email}?subject=${encodeURIComponent(
      'Poptávka z webu',
    )}&body=${encodeURIComponent(telo)}`;
  }, [jmeno, kontakt, zprava]);

  return (
    <section id="kontakt" className="border-t border-line bg-ink py-20 lg:py-28">
      <div className="shell">
        <SectionHead
          tone="dark"
          label={sections.kontakt.label}
          title={sections.kontakt.title}
          lead={sections.kontakt.lead}
        />

        <div className="mt-14 grid gap-px bg-paper/15 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Reveal className="bg-ink p-7 lg:p-10">
            <a
              href={`tel:${site.phoneHref}`}
              className="group/tel block border-b border-paper/15 pb-7"
            >
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-rail text-paper/50">
                <Phone className="h-3.5 w-3.5" aria-hidden />
                Telefon
              </span>
              <span className="mt-3 block font-display text-[clamp(1.9rem,4vw,2.7rem)] font-bold leading-none tracking-tightest text-paper transition-colors group-hover/tel:text-signal">
                {site.phone}
              </span>
            </a>

            <a
              href={`mailto:${site.email}`}
              className="group/mail block border-b border-paper/15 py-7"
            >
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-rail text-paper/50">
                <Mail className="h-3.5 w-3.5" aria-hidden />
                E-mail
              </span>
              <span className="mt-3 block text-[17px] text-paper transition-colors group-hover/mail:text-signal">
                {site.email}
              </span>
            </a>

            <div className="grid gap-7 pt-7 sm:grid-cols-2">
              <div>
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-rail text-paper/50">
                  <MapPin className="h-3.5 w-3.5" aria-hidden />
                  {sections.kontakt.kdeLabel}
                </span>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/70">
                  {sections.kontakt.kde}
                </p>
              </div>
              <div>
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-rail text-paper/50">
                  <Clock className="h-3.5 w-3.5" aria-hidden />
                  {sections.kontakt.kdyLabel}
                </span>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/70">
                  {sections.kontakt.kdy}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="bg-ink p-7 lg:p-10">
            <span className="rail-label text-paper/50">
              {sections.kontakt.formLabel}
            </span>
            <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-paper/65 text-pretty">
              {sections.kontakt.formLead}
            </p>

            <form
              className="mt-7 space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailto;
              }}
            >
              <div>
                <label htmlFor="jmeno" className="sr-only">
                  Jméno
                </label>
                <input
                  id="jmeno"
                  className={pole}
                  placeholder="Jméno"
                  value={jmeno}
                  onChange={(e) => setJmeno(e.target.value)}
                  required
                />
              </div>
              <div>
                <label htmlFor="kontakt" className="sr-only">
                  Telefon nebo e-mail
                </label>
                <input
                  id="kontakt"
                  className={pole}
                  placeholder="Telefon nebo e-mail"
                  value={kontakt}
                  onChange={(e) => setKontakt(e.target.value)}
                  required
                />
              </div>
              <div>
                <label htmlFor="zprava" className="sr-only">
                  Zpráva
                </label>
                <textarea
                  id="zprava"
                  className={`${pole} min-h-[132px] resize-y`}
                  placeholder="O jaký dům jde a co potřebujete"
                  value={zprava}
                  onChange={(e) => setZprava(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" size="lg" variant="signal" className="w-full">
                Odeslat poptávku
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
