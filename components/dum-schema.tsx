'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { schemaLegend } from '@/lib/site';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const WARM = '#C4421F';
const COOL = '#215C7B';
const INK = '#0E1216';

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

/**
 * Řez rodinným domem místo hero fotky: čtyři systémy, které firma montuje,
 * na jednom obrázku. Kresba, ne dekorace, čísla odpovídají legendě pod ní.
 */
export function DumSchema({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  const draw = (delay: number) =>
    reduce
      ? { initial: { pathLength: 1 }, animate: { pathLength: 1 } }
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { duration: 1.4, ease: EASE, delay },
        };

  return (
    <figure className={className}>
      <svg
        viewBox="0 0 640 440"
        className="w-full"
        role="img"
        aria-label="Schematický řez rodinným domem s podlahovým vytápěním, kotelnou, klimatizací a rekuperací."
      >
        {/* terén */}
        <line x1="16" y1="392" x2="624" y2="392" stroke={INK} strokeWidth="1.5" />
        <g stroke={INK} strokeOpacity="0.28" strokeWidth="1">
          {Array.from({ length: 39 }).map((_, i) => (
            <line key={i} x1={18 + i * 16} y1="392" x2={10 + i * 16} y2="404" />
          ))}
        </g>

        {/* obrys domu */}
        <path
          d="M70 392V168L320 52l250 116v224"
          fill="none"
          stroke={INK}
          strokeWidth="1.75"
        />
        {/* stropní deska a podlaha patra */}
        <line x1="70" y1="272" x2="570" y2="272" stroke={INK} strokeWidth="1.25" />
        <line x1="70" y1="168" x2="570" y2="168" stroke={INK} strokeWidth="1.25" />
        {/* příčka technické místnosti */}
        <line x1="452" y1="272" x2="452" y2="392" stroke={INK} strokeWidth="1.25" />

        {/* 1: podlahové vytápění */}
        <motion.path
          d={SMYCKY}
          fill="none"
          stroke={WARM}
          strokeWidth="2.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
          {...draw(0.15)}
        />
        <line x1="88" y1="378" x2="440" y2="378" stroke={INK} strokeOpacity="0.35" strokeWidth="1" />

        {/* 2: kotel nebo jiný zdroj tepla v technické místnosti */}
        <rect x="480" y="292" width="62" height="82" fill="none" stroke={WARM} strokeWidth="2" />
        <line x1="480" y1="316" x2="542" y2="316" stroke={WARM} strokeWidth="1.25" />
        <path d="M511 292v-52" fill="none" stroke={INK} strokeOpacity="0.45" strokeWidth="1.25" />
        {/* odtah spalin skrz střechu */}
        <path d="M511 240v-88" fill="none" stroke={INK} strokeOpacity="0.25" strokeWidth="1.25" strokeDasharray="4 5" />

        {/* 3: klimatizace, vnitřní a venkovní jednotka */}
        <rect x="104" y="192" width="72" height="18" fill="none" stroke={COOL} strokeWidth="2" />
        <motion.path
          d="M140 214v34"
          fill="none"
          stroke={COOL}
          strokeWidth="1.25"
          strokeDasharray="3 4"
          {...draw(0.55)}
        />
        <rect x="592" y="330" width="40" height="46" fill="none" stroke={COOL} strokeWidth="2" />
        <circle cx="612" cy="353" r="13" fill="none" stroke={COOL} strokeWidth="1.25" />
        <motion.path
          d="M176 201h120v148h296"
          fill="none"
          stroke={COOL}
          strokeWidth="1.25"
          strokeDasharray="5 5"
          {...draw(0.7)}
        />

        {/* 4: rekuperace, jednotka v podkroví a rozvody v podhledu */}
        <rect x="286" y="96" width="74" height="46" fill="none" stroke={COOL} strokeWidth="2" />
        <motion.path
          d="M286 119H150v62M360 119h136v62"
          fill="none"
          stroke={COOL}
          strokeWidth="2"
          {...draw(0.9)}
        />
        <motion.path
          d="M150 181h-38M496 181h42"
          fill="none"
          stroke={COOL}
          strokeWidth="2"
          {...draw(1.1)}
        />

        {/* číselné odkazy */}
        {[
          { n: '1', x: 84, y: 364 },
          { n: '2', x: 556, y: 288 },
          { n: '3', x: 92, y: 186 },
          { n: '4', x: 374, y: 92 },
        ].map((m) => (
          <g key={m.n}>
            <circle cx={m.x} cy={m.y} r="10" fill={INK} />
            <text
              x={m.x}
              y={m.y + 3.5}
              textAnchor="middle"
              fill="#F4F3F0"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              {m.n}
            </text>
          </g>
        ))}
      </svg>

      <figcaption className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-5 sm:grid-cols-4">
        {schemaLegend.map((item) => (
          <div key={item.n} className="flex items-center gap-2.5">
            <span
              className={cn(
                'flex h-[18px] w-[18px] shrink-0 items-center justify-center font-mono text-[10px] text-white',
                item.branch === 'teplo' ? 'bg-signal' : 'bg-steel',
              )}
              aria-hidden
            >
              {item.n}
            </span>
            <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              {item.label}
            </span>
          </div>
        ))}
      </figcaption>
    </figure>
  );
}
