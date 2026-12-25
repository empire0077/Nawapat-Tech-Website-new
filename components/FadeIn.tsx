'use client';

import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

// Content stays visible from the first paint (and without JS); only a short slide plays.
export function FadeIn({ children, delay = 0, className, direction = 'up' }: FadeInProps) {
  const directionOffset = {
    up: 12,
    down: -12,
    left: 12,
    right: -12,
    none: 0,
  };

  const initialY = direction === 'up' || direction === 'down' ? directionOffset[direction] : 0;
  const initialX = direction === 'left' || direction === 'right' ? directionOffset[direction] : 0;

  return (
    <motion.div
      initial={{ y: initialY, x: initialX }}
      whileInView={{ y: 0, x: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
