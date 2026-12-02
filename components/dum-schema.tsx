'use client';

import * as React from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { schemaLegend } from '@/lib/site';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Serpentina podlahové smyčky: 9 oblouků mezi příčkou a obvodovou zdí. */
const SMYCKY = (() => {
  const x0 = 100;
  const x1 = 440;
  const yLow = 380;
  const yHigh = 356;
  const step = (x1 - x0) / 9;
  let d = `M${x0} ${yLow}`;
  for (let i = 0; i < 9; i++) {
    const x = x0 + i * step + step;
    d += ` V${i % 2 === 0 ? yHigh : yLow} H${x.toFixed(1)}`;
  }
  return d;
})();

const MARKERS: Record<string, { x: number; y: number }> = {
  '1': { x: 84, y: 364 },
  '2': { x: 556, y: 288 },
  '3': { x: 92, y: 186 },
  '4': { x: 374, y: 92 },
};

/**
 * Řez rodinným domem místo hero fotky: čtyři systémy, které firma montuje,
 * na jednom obrázku. Najetí na položku legendy (nebo focus) ztlumí ostatní
 * systémy, klik vede na řádek služby.
 *
 * Po nakreslení systémy „běží“: voda teče smyčkami, chladivo k venkovní
 * jednotce, vzduch rozvody, spaliny komínem, točí se ventilátor. Pohyb ukazuje,
 * jak to v domě funguje, a mimo obrazovku se zastaví (třídy v globals.css).
 */
export function DumSchema({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [active, setActive] = React.useState<string | null>(null);
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.2 });

  const draw = (delay: number) =>
    reduce
      ? { initial: { pathLength: 1 }, animate: { pathLength: 1 } }
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { duration: 0.7, ease: EASE, delay },
        };

  /** Ztlumí systém, když je vybraný jiný. */
  const dim = (n: string) =>
    cn(
      'transition-opacity duration-150',
      active && active !== n ? 'opacity-20' : 'opacity-100',
    );

  const marker = (n: string) => (
    <g>
      <circle cx={MARKERS[n].x} cy={MARKERS[n].y} r="10" className="fill-ink" />
      <text
        x={MARKERS[n].x}
        y={MARKERS[n].y + 3.5}
        textAnchor="middle"
        className="fill-paper font-mono"
        fontSize="11"
      >
        {n}
      </text>
    </g>
  );

  return (
    <figure ref={ref} className={cn(className, !inView && 'schema-paused')}>
      <div className="plan-grid border border-line-strong bg-paper p-4 sm:p-6">
        <svg
          viewBox="0 0 640 440"
          className="w-full"
          role="img"
          aria-label="Schematický řez rodinným domem s podlahovým vytápěním, kotelnou, klimatizací a rekuperací."
        >
          {/* terén */}
          <line x1="16" y1="392" x2="624" y2="392" className="stroke-ink" strokeWidth="1.5" />
          <g className="stroke-ink" strokeOpacity="0.28" strokeWidth="1">
            {Array.from({ length: 39 }).map((_, i) => (
              <line key={i} x1={18 + i * 16} y1="392" x2={10 + i * 16} y2="404" />
            ))}
          </g>

          {/* obrys domu, stropy a příčka technické místnosti */}
          <g className="stroke-ink" fill="none">
            <path d="M70 392V168L320 52l250 116v224" strokeWidth="1.75" />
            <line x1="70" y1="272" x2="570" y2="272" strokeWidth="1.25" />
            <line x1="70" y1="168" x2="570" y2="168" strokeWidth="1.25" />
            <line x1="452" y1="272" x2="452" y2="392" strokeWidth="1.25" />
          </g>

          {/* 1: podlahové vytápění */}
          <g className={dim('1')}>
            <motion.path
              d={SMYCKY}
              fill="none"
              className="stroke-signal"
              strokeWidth="2.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
              {...draw(0.1)}
            />
            <path d={SMYCKY} fill="none" className="flow stroke-paper" strokeWidth="3" />
            <line x1="88" y1="378" x2="440" y2="378" className="stroke-ink" strokeOpacity="0.35" strokeWidth="1" />
            {marker('1')}
          </g>

          {/* 2: kotel nebo jiný zdroj tepla, odtah spalin skrz střechu */}
          <g className={dim('2')}>
            <rect x="480" y="292" width="62" height="82" fill="none" className="stroke-signal" strokeWidth="2" />
            <line x1="480" y1="316" x2="542" y2="316" className="stroke-signal" strokeWidth="1.25" />
            <path d="M511 292v-52" fill="none" className="stroke-ink" strokeOpacity="0.45" strokeWidth="1.25" />
            <path d="M511 240v-88" fill="none" className="stroke-ink" strokeOpacity="0.15" strokeWidth="1.25" />
            <path d="M511 240v-88" fill="none" className="flow flow-slow stroke-ink" strokeOpacity="0.5" strokeWidth="1.25" />
            {marker('2')}
          </g>

          {/* 3: klimatizace, vnitřní a venkovní jednotka */}
          <g className={dim('3')}>
            <rect x="104" y="192" width="72" height="18" fill="none" className="stroke-steel" strokeWidth="2" />
            <motion.path
              d="M140 214v34"
              fill="none"
              className="stroke-steel"
              strokeWidth="1.25"
              strokeDasharray="3 4"
              {...draw(0.25)}
            />
            <rect x="592" y="330" width="40" height="46" fill="none" className="stroke-steel" strokeWidth="2" />
            <circle cx="612" cy="353" r="13" fill="none" className="stroke-steel" strokeWidth="1.25" />
            <path d="M612 343v20M603.3 348l17.4 10M603.3 358l17.4-10" fill="none" className="fan stroke-steel" strokeWidth="1.25" />
            <motion.path
              d="M176 201h120v148h296"
              fill="none"
              className="stroke-steel"
              strokeWidth="1.25"
              strokeDasharray="5 5"
              {...draw(0.3)}
            />
            <path d="M140 214v34M176 201h120v148h296" fill="none" className="flow stroke-paper" strokeWidth="2" />
            {marker('3')}
          </g>

          {/* 4: rekuperace, jednotka v podkroví a rozvody v podhledu */}
          <g className={dim('4')}>
            <rect x="286" y="96" width="74" height="46" fill="none" className="stroke-steel" strokeWidth="2" />
            <motion.path
              d="M286 119H150v62M360 119h136v62M150 181h-38M496 181h42"
              fill="none"
              className="stroke-steel"
              strokeWidth="2"
              {...draw(0.4)}
            />
            <path
              d="M286 119H150v62M360 119h136v62M150 181h-38M496 181h42"
              fill="none"
              className="flow flow-slow stroke-paper"
              strokeWidth="2.5"
            />
            {marker('4')}
          </g>
        </svg>
      </div>

      <figcaption className="mt-4 grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
        {schemaLegend.map((item) => (
          <a
            key={item.n}
            href={`#${item.service}`}
            onMouseEnter={() => setActive(item.n)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(item.n)}
            onBlur={() => setActive(null)}
            className="group/leg flex min-h-11 items-center gap-2.5 bg-paper px-3 py-2.5 transition-colors hover:bg-paper-deep"
          >
            <span
              className={cn(
                'flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[11px] text-white',
                item.branch === 'teplo' ? 'bg-signal' : 'bg-steel',
              )}
              aria-hidden
            >
              {item.n}
            </span>
            <span className="whitespace-nowrap text-[14px] text-ink-soft group-hover/leg:text-ink">
              {item.label}
            </span>
          </a>
        ))}
      </figcaption>
    </figure>
  );
}
