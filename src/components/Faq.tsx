'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import Reveal from './Reveal';
import { FAQS } from '@/lib/site';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Reveal className="flex flex-col gap-3" delay={0.1}>
      <h3 className="mb-2 font-mono text-[13px] font-medium tracking-[.2em] text-nogueira">PERGUNTAS FREQUENTES</h3>
      {FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="rounded-xl border border-linho-300 bg-linho">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left text-[17px] font-semibold"
            >
              {f.q}
              <motion.svg animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A5A2B" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12h8M12 8v8" />
              </motion.svg>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-[16px] leading-relaxed text-grafite/75">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </Reveal>
  );
}
