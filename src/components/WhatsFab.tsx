'use client';

import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';
import { ChatIcon } from './icons';
import { trackContact } from '@/lib/gtag';
import { SITE } from '@/lib/site';

/** Botão flutuante do WhatsApp com anel de parafuso que gira no hover; aparece depois do topo. */
export default function WhatsFab() {
  const { scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollYProgress, 'change', (p) => setShow(p > 0.04));
  return (
    <motion.a
      href={SITE.waShortLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      onClick={() => trackContact('botao-flutuante')}
      initial={false}
      animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.6 }}
      style={{ pointerEvents: show ? 'auto' : 'none' }}
      className="group fixed bottom-5 right-5 z-50 grid h-16 w-16 place-items-center rounded-full bg-ambar text-grafite shadow-[0_14px_30px_-10px_rgba(0,0,0,.6)]"
    >
      <svg width="64" height="64" viewBox="0 0 64 64" className="absolute inset-0 transition-transform duration-700 group-hover:rotate-180" aria-hidden="true">
        <circle cx="32" cy="32" r="29" fill="none" stroke="#8A5A2B" strokeWidth="2" strokeDasharray="3 5" />
      </svg>
      <ChatIcon />
    </motion.a>
  );
}
