'use client';

import * as React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { process, sections } from '@/lib/site';

/**
 * Časová osa: na desktopu vodorovně, na mobilu svisle. Čísla jsou skutečné pořadí.
 * Osa se při scrollu vybarvuje signální barvou podle toho, kam čtenář došel.
 * Při omezeném pohybu zůstane jen šedá osa.
 */
export function Postup() {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 55%'],
  });
  // Lehké dotažení, ať se osa netrhá s každým krokem kolečka.
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30 });

  return (
    <section
      id="postup"
      className="scroll-mt-16 border-t border-line bg-paper py-20 lg:scroll-mt-20 lg:py-28"
    >
      <div className="shell">
        <SectionHead
          title={sections.postup.title}
          lead={sections.postup.lead}
        />

        <Reveal delay={0.08}>
          <ol ref={ref} className="relative mt-14 grid lg:mt-20 lg:grid-cols-6">
            {!reduce ? (
              <>
                <motion.span
                  className="absolute left-0 top-0 h-full w-[2px] origin-top bg-signal lg:hidden"
                  style={{ scaleY: progress }}
                  aria-hidden
                />
                <motion.span
                  className="absolute inset-x-0 top-0 hidden h-[2px] origin-left bg-signal lg:block"
                  style={{ scaleX: progress }}
                  aria-hidden
                />
              </>
            ) : null}
            {process.map((item) => (
              <li
                key={item.step}
                className="relative border-l border-line-strong pb-10 pl-8 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-8"
              >
                <span
                  className="absolute -left-[5px] top-[5px] z-10 h-[9px] w-[9px] bg-ink lg:-top-[5px] lg:left-0"
                  aria-hidden
                />
                <span className="font-mono text-[13px] text-signal">{item.step}</span>
                <h3 className="mt-3 font-display text-[18px] font-bold leading-[1.15] tracking-tightest text-balance">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-ink-soft text-pretty">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
