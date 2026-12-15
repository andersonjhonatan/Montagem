'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import Reveal from './Reveal';

/** Fechamento com o nível de bolha: a bolha escorrega até o centro quando aparece na tela. */
export default function FinalCta({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <section className="bp-dark relative overflow-hidden bg-grafite text-linho">
      <div className="mx-auto flex max-w-site flex-col items-center gap-8 px-5 py-32 text-center">
        <svg width="220" height="44" viewBox="0 0 220 44" aria-hidden="true">
          <rect x="2" y="6" width="216" height="32" rx="6" fill="#F2A93B" stroke="#1C1B19" strokeWidth="2" />
          <rect x="80" y="12" width="60" height="20" rx="10" fill="#E7F2C8" stroke="#1C1B19" strokeWidth="1.5" />
          <line x1="100" y1="12" x2="100" y2="32" stroke="#1C1B19" />
          <line x1="120" y1="12" x2="120" y2="32" stroke="#1C1B19" />
          <motion.circle
            cx="110"
            cy="22"
            r="7"
            fill="#9BC45A"
            initial={reduce ? false : { x: -55 }}
            whileInView={{ x: [-55, 18, -8, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
          />
        </svg>
        <Reveal>
          <h2 className="font-display text-[clamp(38px,6vw,80px)] font-black uppercase leading-[.95] tracking-tight">
            No prumo.
            <br />
            No esquadro.
            <br />
            <span className="text-ambar">Com cuidado.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-[18px] text-linho-300">Comprou um móvel e precisa montar? Consulte um horário pelo WhatsApp.</p>
        </Reveal>
        <Reveal delay={0.2}>{children}</Reveal>
      </div>
      <div className="h-4 text-ambar/60 ruler-b" aria-hidden="true" />
    </section>
  );
}
