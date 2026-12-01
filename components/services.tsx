import Image from 'next/image';
import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { branches, photos, sections, services, type Branch } from '@/lib/site';
import { cn } from '@/lib/utils';

/**
 * Rejstřík služeb po řádcích, rozdělený na teplo a vzduch. Fotka u řádku je
 * doklad, že to firma dělá; kde fotka není, zůstane sloupec prázdný.
 */
function BranchBlock({ id }: { id: Branch }) {
  const branch = branches.find((b) => b.id === id)!;
  const items = services.filter((s) => s.branch === id);
  const warm = id === 'teplo';

  return (
    <div className="mt-16 lg:mt-20">
      <Reveal>
        <div className="border-b-2 border-ink pb-6">
          <h3 className="flex max-w-[20ch] gap-4 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-[1.08] tracking-tightest text-balance">
            <span
              className={cn('mt-[0.35em] h-3 w-3 shrink-0', warm ? 'bg-signal' : 'bg-steel')}
              aria-hidden
            />
            {branch.title}
          </h3>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft text-pretty md:pl-7">
            {branch.lead}
          </p>
        </div>
      </Reveal>

      <ul>
        {items.map((service) => {
          const photo = photos.find((p) => p.src === service.photo);
          return (
            <li
              key={service.id}
              id={service.id}
              className="scroll-mt-24 border-b border-line lg:scroll-mt-28"
            >
              <Reveal className="grid gap-5 py-8 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-10 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,11rem)] lg:py-10">
                <h4 className="font-display text-[20px] font-bold leading-[1.15] tracking-tightest text-balance">
                  {service.title}
                </h4>

                <div>
                  <p className="max-w-[52ch] text-[16px] leading-relaxed text-ink-soft text-pretty">
                    {service.lead}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-[15px] leading-snug text-ink-muted"
                      >
                        <span
                          className={cn(
                            'mt-[9px] h-px w-3 shrink-0',
                            warm ? 'bg-signal' : 'bg-steel',
                          )}
                          aria-hidden
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {photo ? (
                  <figure className="max-w-[14rem] md:col-start-2 lg:col-start-auto lg:max-w-none">
                    <div
                      className="relative w-full overflow-hidden border border-line bg-paper-deep"
                      style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 176px, 224px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 font-mono text-[12px] leading-snug text-ink-muted">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ) : null}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Services() {
  return (
    <section id="sluzby" className="scroll-mt-16 bg-paper py-20 lg:scroll-mt-20 lg:py-28">
      <div className="shell">
        <SectionHead title={sections.sluzby.title} lead={sections.sluzby.lead} />
        {branches.map((b) => (
          <BranchBlock key={b.id} id={b.id} />
        ))}
      </div>
    </section>
  );
}
