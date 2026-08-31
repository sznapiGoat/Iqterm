import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { process, sections } from '@/lib/site';

export function Postup() {
  return (
    <section
      id="postup"
      className="border-t border-line bg-paper-deep/50 py-20 lg:py-28"
    >
      <div className="shell">
        <SectionHead
          align="between"
          label={sections.postup.label}
          title={sections.postup.title}
          lead={sections.postup.lead}
        />

        <Reveal delay={0.1}>
          <div className="mt-14 h-1.5 w-full dim-ticks lg:mt-16" aria-hidden />
        </Reveal>

        <RevealGroup className="grid gap-px bg-line-strong sm:grid-cols-2 lg:grid-cols-3">
          {process.map((item) => (
            <RevealItem
              key={item.step}
              as="article"
              className="bg-paper p-7 lg:p-8"
            >
              <span className="font-mono text-[12px] tracking-rail text-signal">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-[18px] font-bold leading-[1.15] tracking-tightest">
                {item.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-soft text-pretty">
                {item.text}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
