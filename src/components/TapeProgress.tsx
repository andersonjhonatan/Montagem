'use client';

import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

/** Trena no topo: abre conforme a rolagem e mostra os "centímetros" percorridos. */
export default function TapeProgress() {
  const { scrollYProgress } = useScroll();
  const label = useRef<HTMLDivElement>(null);
  const left = useTransform(scrollYProgress, (p) => `clamp(34px, ${p * 100}vw, calc(100vw - 34px))`);
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (label.current) label.current.textContent = `${Math.round(p * 480)} cm`;
  });
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-4 bg-grafite-900" aria-hidden="true">
      <motion.div className="h-full origin-left bg-ambar text-grafite ruler-b" style={{ scaleX: scrollYProgress }} />
      <motion.div
        ref={label}
        className="absolute top-0 h-4 -translate-x-1/2 rounded-sm bg-grafite px-1.5 font-mono text-[10px] font-bold leading-4 text-ambar ring-1 ring-ambar/60"
        style={{ left }}
      >
        0 cm
      </motion.div>
    </div>
  );
}
