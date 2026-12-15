'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { useRef } from 'react';
import { WORKS } from '@/lib/site';

export default function Gallery() {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0 });
  const reduce = useReducedMotion();

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('figure');
    el.scrollBy({ left: dir * ((card?.getBoundingClientRect().width ?? 320) + 24), behavior: 'smooth' });
  };

  return (
    <section id="trabalhos" className="bg-linho">
      <div className="mx-auto max-w-site px-5 pt-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 inline-block pb-3 font-mono text-[13px] font-medium tracking-[.2em] text-nogueira ruler-b">03 / TRABALHOS REAIS</p>
            <h2 className="font-display text-[clamp(34px,4.4vw,56px)] font-black uppercase leading-[.98] tracking-tight">
              Montado por mim.
              <br />
              Fotografado na casa do cliente.
            </h2>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => step(-1)} aria-label="Foto anterior" className="grid h-[52px] w-[52px] place-items-center rounded-xl border-[1.5px] border-grafite hover:bg-grafite hover:text-linho">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Próxima foto" className="grid h-[52px] w-[52px] place-items-center rounded-xl border-[1.5px] border-grafite bg-grafite text-linho hover:bg-nogueira">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
      <div
        ref={track}
        className="g-pad no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-28"
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse' || !track.current) return;
          drag.current = { down: true, x: e.clientX, left: track.current.scrollLeft };
        }}
        onPointerMove={(e) => {
          if (drag.current.down && track.current) track.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
        }}
        onPointerUp={() => (drag.current.down = false)}
        onPointerLeave={() => (drag.current.down = false)}
      >
        {WORKS.map((w, i) => (
          <motion.figure
            key={w.src}
            className="relative w-[280px] shrink-0 snap-start sm:w-[340px]"
            initial={reduce ? false : { opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1], delay: Math.min(i, 4) * 0.1 }}
          >
            <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-linho-200">
              <Image
                src={w.src}
                alt={`${w.label} montado pela Seu Montador`}
                fill
                sizes="(max-width: 640px) 280px, 340px"
                className="pointer-events-none object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <i className="absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-ambar" />
              <i className="absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-ambar" />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-3">
              <span className="font-display text-[16px] font-extrabold uppercase">{w.label}</span>
              <span className="font-mono text-[12px] text-nogueira">{w.tag}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
