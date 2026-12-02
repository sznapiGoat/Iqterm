'use client';

import * as React from 'react';
import Image from 'next/image';
import * as Dialog from '@radix-ui/react-dialog';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { galleryPhotos as photos, photoGroups, sections, services } from '@/lib/site';
import { cn } from '@/lib/utils';

/** Prázdný stav: rámečky s popisem záběru, dokud nejsou fotky z realizací. */
function Placeholders() {
  return (
    <RevealGroup className="mt-14 grid gap-px bg-line-strong sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
      {services.map((service) => (
        <RevealItem key={service.id} className="bg-paper p-7">
          <div
            className="flex aspect-[4/3] items-center justify-center border border-dashed border-line-strong plan-grid"
            aria-hidden
          >
            <span className="font-mono text-[12px] text-ink-muted">
              {sections.realizace.prazdnyRamecek}
            </span>
          </div>
          <p className="mt-4 font-mono text-[12px] text-ink-muted">
            {service.title}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-soft text-pretty">
            {service.shot}
          </p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

export function Realizace() {
  const [group, setGroup] = React.useState('vse');
  const [open, setOpen] = React.useState<number | null>(null);

  const shown = React.useMemo(
    () => (group === 'vse' ? photos : photos.filter((p) => p.group === group)),
    [group],
  );

  const move = React.useCallback(
    (dir: number) =>
      setOpen((i) =>
        i === null ? null : (i + dir + shown.length) % shown.length,
      ),
    [shown.length],
  );

  const active = open === null ? null : shown[open];

  return (
    <section
      id="realizace"
      className="scroll-mt-16 border-t border-line bg-paper-deep/50 py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="shell">
        <SectionHead
          title={sections.realizace.title}
          lead={
            photos.length
              ? sections.realizace.lead
              : sections.realizace.leadPrazdno
          }
        />

        {photos.length === 0 ? (
          <Placeholders />
        ) : (
          <>
            {photoGroups.length > 1 ? (
              <Reveal delay={0.08}>
                <div className="mt-10 flex flex-wrap gap-px bg-line-strong">
                  {photoGroups
                    .filter(
                      (g) =>
                        g.id === 'vse' || photos.some((p) => p.group === g.id),
                    )
                    .map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGroup(g.id)}
                        className={cn(
                          'px-5 py-2.5 font-mono text-[12px] transition-colors',
                          group === g.id
                            ? 'bg-ink text-paper'
                            : 'bg-paper text-ink-muted hover:text-ink',
                        )}
                      >
                        {g.label}
                      </button>
                    ))}
                </div>
              </Reveal>
            ) : null}

            {/* Kontaktní arch: fotky v přirozeném poměru stran a nejvýš v původní
                velikosti. Mají kolem 450 px, větší by byly rozmazané. */}
            <RevealGroup className="mt-12 grid grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
              {shown.map((photo, i) => (
                <RevealItem key={photo.src}>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    className="group/photo block w-full text-left"
                  >
                    <span
                      className="relative block w-full overflow-hidden border border-line bg-paper-deep"
                      style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 240px, (min-width: 640px) 30vw, 46vw"
                        className="object-cover"
                      />
                      <span className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover/photo:bg-ink/10" />
                    </span>
                    <span className="mt-3 block border-t border-line pt-3 font-mono text-[12px] text-ink-muted">
                      {photo.caption}
                    </span>
                  </button>
                </RevealItem>
              ))}
            </RevealGroup>
          </>
        )}
      </div>

      <Dialog.Root
        open={open !== null}
        onOpenChange={(v) => setOpen(v ? open : null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-ink/95" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 outline-none sm:p-10"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') move(1);
              if (e.key === 'ArrowLeft') move(-1);
            }}
          >
            <Dialog.Title className="sr-only">
              {active?.caption ?? 'Fotka realizace'}
            </Dialog.Title>
            {active ? (
              // Nikdy větší než originál: fotky mají kolem 450 px a zvětšené by byly rozmazané.
              <figure
                style={{
                  width: `min(100%, ${active.w}px, calc((100svh - 10rem) * ${active.w / active.h}))`,
                }}
              >
                <div
                  className="relative w-full"
                  style={{ aspectRatio: `${active.w} / ${active.h}` }}
                >
                  <Image
                    src={active.src}
                    alt={active.alt}
                    fill
                    sizes={`${active.w}px`}
                    className="object-contain"
                  />
                </div>
                <figcaption className="mt-4 text-center font-mono text-[12px] text-paper/70">
                  {active.caption}
                </figcaption>
              </figure>
            ) : null}

            <button
              type="button"
              onClick={() => move(-1)}
              aria-label={sections.realizace.predchozi}
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label={sections.realizace.dalsi}
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <Dialog.Close
              aria-label={sections.realizace.zavrit}
              className="absolute right-3 top-3 flex h-12 w-12 items-center justify-center border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
