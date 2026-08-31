import { FileText, ShieldCheck, Receipt, ClipboardList } from 'lucide-react';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { doklady, identity, sections, site } from '@/lib/site';

/** Ikona k dokladu — text je v lib/site.ts, tady se jen páruje kresba. */
const ikony = {
  nabidka: FileText,
  protokoly: ClipboardList,
  zaruka: ShieldCheck,
  faktura: Receipt,
} as const;

export function Firma() {
  const rows = identity.filter((row) => row.value);

  return (
    <section
      id="firma"
      className="border-t border-line bg-paper-deep/50 py-20 lg:py-28"
    >
      <div className="shell">
        <SectionHead
          label={sections.firma.label}
          title={sections.firma.title}
          lead={sections.firma.lead}
        />

        <div className="mt-14 grid gap-px bg-line-strong lg:mt-16 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <Reveal className="bg-paper p-7 lg:p-9">
            <span className="rail-label">{sections.firma.udajeLabel}</span>
            <dl className="mt-6 divide-y divide-line">
              <div className="flex flex-col gap-1 pb-4">
                <dt className="font-mono text-[11px] uppercase tracking-rail text-ink-muted">
                  {sections.firma.nazevLabel}
                </dt>
                <dd className="font-display text-[17px] font-bold tracking-tightest">
                  {site.name}
                </dd>
              </div>
              {rows.map((row) => (
                <div key={row.label} className="flex flex-col gap-1 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-rail text-ink-muted">
                    {row.label}
                  </dt>
                  <dd className="text-[15px] text-ink-soft">{row.value}</dd>
                </div>
              ))}
              <div className="flex flex-col gap-1 pt-4">
                <dt className="font-mono text-[11px] uppercase tracking-rail text-ink-muted">
                  {sections.firma.siteLabel}
                </dt>
                <dd className="flex gap-4 text-[15px]">
                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="text-steel underline underline-offset-4 hover:text-signal"
                  >
                    Facebook
                  </a>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="text-steel underline underline-offset-4 hover:text-signal"
                  >
                    Instagram
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <RevealGroup className="grid gap-px bg-line-strong sm:grid-cols-2">
            {doklady.map((item) => {
              const Ikona = ikony[item.id as keyof typeof ikony];
              return (
              <RevealItem key={item.id} as="article" className="bg-paper p-7 lg:p-9">
                <Ikona className="h-5 w-5 text-steel" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-5 font-display text-[17px] font-bold leading-[1.2] tracking-tightest">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-soft text-pretty">
                  {item.text}
                </p>
              </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
