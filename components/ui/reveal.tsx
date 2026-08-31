'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const tags = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  article: motion.article,
  span: motion.span,
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: keyof typeof tags;
};

/** Fade + short lift on first entry. Reduced motion keeps the element visible from the start. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  as = 'div',
}: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = tags[as];

  return (
    <Comp
      className={className}
      initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px -8% 0px' }}
      transition={{ duration: 0.65, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** Wipes an image open from the bottom edge, the way a cover plate comes off. */
export function MaskReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn('overflow-hidden', className)}
      initial={
        reduce
          ? { clipPath: 'inset(0% 0% 0% 0%)' }
          : { clipPath: 'inset(0% 0% 100% 0%)' }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.95, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Staggers direct children through Reveal-like motion. */
export function RevealGroup({
  children,
  className,
  step = 0.07,
}: {
  children: React.ReactNode;
  className?: string;
  step?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-12% 0px' }}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: reduce ? 0 : step } },
      }}
    >
      {children}
    </motion.div>
  );
}

export const revealItem = {
  hidden: { opacity: 0, y: 20 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export const revealItemStatic = {
  hidden: { opacity: 1, y: 0 },
  shown: { opacity: 1, y: 0 },
};

export function useItemVariants() {
  const reduce = useReducedMotion();
  return reduce ? revealItemStatic : revealItem;
}

/** Položka uvnitř RevealGroup — bere stagger z rodiče, ne z vlastního whileInView. */
export function RevealItem({
  children,
  className,
  as = 'div',
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  as?: keyof typeof tags;
} & Record<string, unknown>) {
  const reduce = useReducedMotion();
  const Comp = tags[as];

  return (
    <Comp
      className={className}
      variants={reduce ? revealItemStatic : revealItem}
      {...rest}
    >
      {children}
    </Comp>
  );
}
