import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

type RevealTag = 'div' | 'li' | 'article';

interface MotionRevealProps {
  children: ReactNode;
  as?: RevealTag;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  blur?: number;
  scale?: number;
  amount?: number;
}

const MOTION_TAGS = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
} as const;

export function MotionReveal({
  children,
  as = 'div',
  className,
  delay = 0,
  duration = 0.65,
  y = 20,
  blur = 10,
  scale = 1,
  amount = 0.08,
}: MotionRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  const MotionTag = MOTION_TAGS[as];

  return (
    <MotionTag
      className={className}
      initial={{
        opacity: 0,
        y,
        scale,
        filter: `blur(${blur}px)`,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        transitionEnd: { filter: 'none' },
      }}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
