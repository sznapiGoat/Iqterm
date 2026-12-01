'use client';

import * as React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { sections, site } from '@/lib/site';

const pole =
  'w-full rounded-none border border-line-strong bg-paper px-4 py-3 text-[16px] text-ink outline-none transition-colors focus:border-ink';

export function Kontakt() {
  const [jmeno, setJmeno] = React.useState('');
  const [kontakt, setKontakt] = React.useState('');
  const [zprava, setZprava] = React.useState('');
  const [odeslano, setOdeslano] = React.useState(false);

  const mailto = React.useMemo(() => {
    const telo = [
      zprava,
      '',
      `Jméno: ${jmeno}`,
      `Telefon nebo e-mail: ${kontakt}`,
    ].join('\n');
    return `mailto:${site.email}?subject=${encodeURIComponent(
      sections.kontakt.predmet,
    )}&body=${encodeURIComponent(telo)}`;
  }, [jmeno, kontakt, zprava]);

  return (
    <section
      id="kontakt"
      className="scroll-mt-16 border-t border-line bg-ink py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="shell">
        <SectionHead
          tone="dark"
          title={sections.kontakt.title}
          lead={sections.kontakt.lead}
        />

        <div className="mt-14 grid gap-px bg-paper/15 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Reveal className="bg-ink p-7 lg:p-10">
            <a
              href={`tel:${site.phoneHref}`}
              className="group/tel block border-b border-paper/15 pb-7"
            >
              <span className="flex items-center gap-2 text-[14px] text-paper/70">
                <Phone className="h-3.5 w-3.5" aria-hidden />
                {sections.kontakt.telefonLabel}
              </span>
              <span className="mt-3 block font-mono text-[clamp(1.9rem,4vw,2.7rem)] font-medium leading-none tracking-[-0.03em] text-paper underline-offset-[6px] group-hover/tel:underline">
                {site.phone}
              </span>
            </a>

            <a
              href={`mailto:${site.email}`}
              className="group/mail block border-b border-paper/15 py-7"
            >
              <span className="flex items-center gap-2 text-[14px] text-paper/70">
                <Mail className="h-3.5 w-3.5" aria-hidden />
                {sections.kontakt.emailLabel}
              </span>
              <span className="mt-3 block break-all text-[17px] text-paper underline-offset-4 group-hover/mail:underline">
                {site.email}
              </span>
            </a>

            <div className="pt-7">
              <span className="flex items-center gap-2 text-[14px] text-paper/70">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {sections.kontakt.kdeLabel}
              </span>
              <p className="mt-3 text-[15px] leading-relaxed text-paper/70">
                {sections.kontakt.kde}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="bg-ink p-7 lg:p-10">
            <h3 className="font-display text-[20px] font-bold tracking-tightest text-paper">
              {sections.kontakt.formLabel}
            </h3>
            <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-paper/70 text-pretty">
              {sections.kontakt.formLead}
            </p>

            <form
              className="mt-7 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailto;
                setOdeslano(true);
              }}
            >
              <div>
                <label
                  htmlFor="jmeno"
                  className="mb-1.5 block text-[14px] text-paper/80"
                >
                  {sections.kontakt.pole.jmeno}
                </label>
                <input
                  id="jmeno"
                  autoComplete="name"
                  className={pole}
                  value={jmeno}
                  onChange={(e) => setJmeno(e.target.value)}
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="kontakt"
                  className="mb-1.5 block text-[14px] text-paper/80"
                >
                  {sections.kontakt.pole.kontakt}
                </label>
                <input
                  id="kontakt"
                  className={pole}
                  value={kontakt}
                  onChange={(e) => setKontakt(e.target.value)}
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="zprava"
                  className="mb-1.5 block text-[14px] text-paper/80"
                >
                  {sections.kontakt.pole.zprava}
                </label>
                <textarea
                  id="zprava"
                  className={`${pole} min-h-[132px] resize-y`}
                  value={zprava}
                  onChange={(e) => setZprava(e.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                size="lg"
                variant="signal"
                className="mt-2 w-full"
              >
                {sections.kontakt.odeslat}
              </Button>
              <p
                className="text-[14px] leading-relaxed text-paper/70"
                aria-live="polite"
              >
                {odeslano ? (
                  <>
                    {sections.kontakt.odeslano}{' '}
                    <a
                      href={`mailto:${site.email}`}
                      className="text-paper underline underline-offset-4"
                    >
                      {site.email}
                    </a>
                    .
                  </>
                ) : (
                  sections.kontakt.povinne
                )}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
