import { Reveal } from '@/components/ui/reveal';
import { cn } from '@/lib/utils';

export function SectionHead({
  label,
  title,
  lead,
  align = 'left',
  tone = 'light',
  className,
}: {
  label?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: 'left' | 'between';
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === 'between'
          ? 'flex flex-col gap-8 md:flex-row md:items-end md:justify-between'
          : 'max-w-3xl',
        className,
      )}
    >
      <Reveal>
        {label ? (
          <div
            className={cn(
              'mb-5 flex items-center gap-3',
              tone === 'dark' ? 'text-paper/50' : 'text-ink-muted',
            )}
          >
            <span
              className={cn(
                'h-px w-8',
                tone === 'dark' ? 'bg-paper/25' : 'bg-line-strong',
              )}
            />
            <span
              className={cn(
                'font-mono text-[11px] uppercase tracking-rail',
                tone === 'dark' ? 'text-paper/55' : 'text-ink-muted',
              )}
            >
              {label}
            </span>
          </div>
        ) : null}
        <h2
          className={cn(
            'max-w-[18ch] font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.02] tracking-tightest text-balance',
            tone === 'dark' ? 'text-paper' : 'text-ink',
          )}
        >
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={0.08}>
          <p
            className={cn(
              'max-w-[46ch] text-[16px] leading-relaxed text-pretty',
              align === 'between' ? 'md:pb-2' : 'mt-6',
              tone === 'dark' ? 'text-paper/70' : 'text-ink-soft',
            )}
          >
            {lead}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
