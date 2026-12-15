'use client';

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef, useState } from 'react';
import PlateButton from './PlateButton';
import { DrillIcon } from './icons';
import { SITE } from '@/lib/site';

/* A linha do tempo da montagem vai de 0 a T "segundos" e é mapeada para o progresso da rolagem. */
const T = 10.6;
const r = (at: number, dur: number): [number, number] => [at / T, Math.min((at + dur) / T, 1)];

function useSeg(p: MotionValue<number>, at: number, dur: number, from: number, to: number) {
  return useTransform(p, r(at, dur), [from, to], { clamp: true });
}

const STEPS = [
  { at: 0, label: '01 LATERAIS' },
  { at: 0.22, label: '02 FUNDO' },
  { at: 0.38, label: '03 PRATELEIRAS' },
  { at: 0.55, label: '04 PORTAS' },
  { at: 0.72, label: '05 PARAFUSOS' },
  { at: 0.86, label: '06 NÍVEL' },
];

const ITEM = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] as const } } };

const SCREWS: [number, number][] = [[132, 110], [428, 110], [132, 528], [428, 528], [132, 320], [428, 320]];

function Screw({ p, i, cx, cy }: { p: MotionValue<number>; i: number; cx: number; cy: number }) {
  const at = 7.3 + i * 0.12;
  const scale = useSeg(p, at, 0.8, 0, 1);
  const rotate = useSeg(p, at, 0.8, -540, 0);
  return (
    <motion.g style={{ scale, rotate, opacity: scale, transformBox: 'fill-box', transformOrigin: 'center' }}>
      <circle cx={cx} cy={cy} r="7" />
      <path d={`M${cx - 4} ${cy}h8M${cx} ${cy - 4}v8`} />
    </motion.g>
  );
}

export default function HeroAssembly() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Com "reduzir movimento" o móvel já aparece montado
  const p = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setActive(STEPS.filter((s) => v >= s.at).length));

  const box = { opacity: useSeg(p, 0, 0.9, 1, 0), y: useSeg(p, 0, 0.9, 0, 70), scale: useSeg(p, 0, 0.9, 1, 0.85) };
  const left = { x: useSeg(p, 0.3, 1.2, -280, 0), opacity: useSeg(p, 0.3, 1.2, 0, 1) };
  const right = { x: useSeg(p, 0.3, 1.2, 280, 0), opacity: useSeg(p, 0.3, 1.2, 0, 1) };
  const base = { y: useSeg(p, 0.4, 1, 160, 0), opacity: useSeg(p, 0.4, 1, 0, 1) };
  const top = { y: useSeg(p, 0.8, 1.2, -220, 0), rotate: useSeg(p, 0.8, 1.2, -8, 0), opacity: useSeg(p, 0.8, 1.2, 0, 1) };
  const back = { opacity: useSeg(p, 2.2, 1.2, 0, 1), scale: useSeg(p, 2.2, 1.2, 0.86, 1) };
  const mid = { y: useSeg(p, 3, 0.9, -320, 0), opacity: useSeg(p, 3, 0.9, 0, 1) };
  const shelf1 = { x: useSeg(p, 3.8, 0.8, -320, 0), opacity: useSeg(p, 3.8, 0.8, 0, 1) };
  const shelf2 = { x: useSeg(p, 4.2, 0.8, -320, 0), opacity: useSeg(p, 4.2, 0.8, 0, 1) };
  const rod = { x: useSeg(p, 4.6, 0.8, 320, 0), opacity: useSeg(p, 4.6, 0.8, 0, 1) };
  const drawer = { y: useSeg(p, 5.1, 1, 180, 0), opacity: useSeg(p, 5.1, 1, 0, 1) };
  const doorL = { scaleX: useSeg(p, 5.9, 1.2, 0, 1), opacity: useSeg(p, 5.9, 1.2, 0, 1) };
  const doorR = { scaleX: useSeg(p, 6.2, 1.2, 0, 1), opacity: useSeg(p, 6.2, 1.2, 0, 1) };
  const level = { y: useSeg(p, 8.5, 0.8, -140, 0), opacity: useSeg(p, 8.5, 0.8, 0, 1) };
  const bubbleX = useSeg(p, 9.1, 0.8, -16, 0);
  const dim = useSeg(p, 9.3, 1, 1, 0);
  const labels = useSeg(p, 9.9, 0.5, 0, 1);
  const badge = { opacity: useSeg(p, 10, 0.6, 0, 1), y: useSeg(p, 10, 0.6, 24, 0) };

  const fb = { transformBox: 'fill-box' as const, transformOrigin: 'center' };

  return (
    <section id="inicio" ref={ref} className="relative h-[320vh] bg-grafite text-linho">
      <div className="bp-dark sticky top-0 flex min-h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-site items-center gap-6 px-5 py-10 sm:gap-10 sm:py-24 lg:grid-cols-[1.05fr_1fr]">
          <motion.div
            className="flex flex-col gap-7"
            initial={reduce ? false : 'hidden'}
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
          >
            <motion.p variants={ITEM} className="flex items-center gap-3 font-mono text-[13px] font-medium tracking-[.2em] text-ambar">
              <span className="inline-block h-px w-10 bg-ambar" />
              MONTADOR DE MÓVEIS · CABEDELO E JOÃO PESSOA
            </motion.p>
            <motion.h1 variants={ITEM} className="font-display text-[clamp(42px,6.2vw,84px)] font-black uppercase leading-[.95] tracking-tight">
              Do móvel
              <br />
              na caixa ao
              <br />
              <span className="text-ambar">móvel no lugar.</span>
            </motion.h1>
            <motion.p variants={ITEM} className="hidden max-w-[520px] text-[18px] leading-relaxed text-linho-300 sm:block">
              Montagem e desmontagem de móveis em Intermares, Bessa, Cabedelo, Manaíra e bairros próximos. Ferramenta própria, peças conferidas e
              ambiente limpo no final.
            </motion.p>
            <motion.div variants={ITEM} className="flex flex-wrap gap-4">
              <PlateButton href={SITE.waShortLink} track="hero">
                <DrillIcon />
                Pedir orçamento no WhatsApp
              </PlateButton>
              <PlateButton href="#trabalhos" variant="ghost">
                Ver trabalhos
              </PlateButton>
            </motion.div>
            <motion.ol
              variants={ITEM}
              className="mt-2 hidden flex-wrap gap-x-5 gap-y-2 border-t border-dashed border-prata/20 pt-5 font-mono text-[12px] tracking-[.12em] sm:flex"
              aria-label="Etapas da montagem"
            >
              {STEPS.map((s, i) => (
                <li key={s.label} className={i < active ? 'text-ambar' : 'text-prata/45'}>
                  {s.label}
                </li>
              ))}
            </motion.ol>
            <motion.p variants={ITEM} className="hidden font-mono text-[12px] text-prata/50 sm:block">
              ↓ Role a página para montar o guarda-roupa
            </motion.p>
          </motion.div>

          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[540px]">
            <svg viewBox="0 0 560 640" className="w-full overflow-visible" role="img" aria-label="Guarda-roupa sendo montado peça por peça">
              <defs>
                <pattern id="grain" width="40" height="40" patternUnits="userSpaceOnUse">
                  <rect width="40" height="40" fill="#B8834F" />
                  <path d="M0 8 C10 6 20 11 40 8 M0 22 C14 20 24 25 40 21 M0 34 C12 33 26 37 40 33" stroke="#A07043" strokeWidth="1.2" fill="none" />
                </pattern>
                <pattern id="grainD" width="40" height="40" patternUnits="userSpaceOnUse">
                  <rect width="40" height="40" fill="#8A5A2B" />
                  <path d="M0 10 C12 8 24 13 40 10 M0 28 C14 26 26 31 40 27" stroke="#7A4E24" strokeWidth="1.2" fill="none" />
                </pattern>
              </defs>
              <ellipse cx="280" cy="548" rx="210" ry="14" fill="#000" opacity=".35" />

              <motion.g style={{ ...box, ...fb }}>
                <rect x="150" y="370" width="260" height="168" rx="4" fill="#C9A27A" stroke="#8A5A2B" strokeWidth="2" />
                <path d="M150 370 L180 338 H380 L410 370" fill="#B88E63" stroke="#8A5A2B" strokeWidth="2" />
                <rect x="262" y="338" width="36" height="200" fill="#F2A93B" opacity=".85" />
                <rect x="176" y="414" width="70" height="44" fill="#F4EEE4" stroke="#8A5A2B" />
                <path d="M184 426h54M184 436h40M184 446h48" stroke="#8A5A2B" strokeWidth="2" />
                <text x="350" y="500" textAnchor="middle" fontFamily="var(--font-roboto-mono), monospace" fontWeight="700" fontSize="15" fill="#5C4129">SEU MÓVEL</text>
                <path d="M330 400v-18l-7 8M330 382l7 8M352 400v-18l-7 8M352 382l7 8" stroke="#5C4129" strokeWidth="2.4" fill="none" />
              </motion.g>

              <motion.g style={{ ...back, ...fb }}>
                <rect x="142" y="124" width="276" height="396" fill="#5C4129" />
                <path d="M142 190h276M142 260h276M142 330h276M142 400h276M142 470h276" stroke="#4F3823" strokeWidth="2" />
              </motion.g>
              <motion.g style={mid}><rect x="276" y="124" width="12" height="396" fill="url(#grainD)" /></motion.g>
              <motion.g style={shelf1}><rect x="142" y="252" width="134" height="11" fill="url(#grain)" /></motion.g>
              <motion.g style={shelf2}><rect x="142" y="372" width="134" height="11" fill="url(#grain)" /></motion.g>
              <motion.g style={rod}>
                <line x1="290" y1="168" x2="416" y2="168" stroke="#D8D8D5" strokeWidth="5" strokeLinecap="round" />
                <path d="M318 168v20l-14 14h28l-14-14M360 168v20l-14 14h28l-14-14" stroke="#D8D8D5" strokeWidth="2.5" fill="none" />
              </motion.g>
              <motion.g style={drawer}>
                <rect x="142" y="456" width="276" height="62" fill="url(#grain)" stroke="#8A5A2B" strokeWidth="2" />
                <rect x="250" y="482" width="60" height="7" rx="3.5" fill="#D8D8D5" />
              </motion.g>
              <motion.g style={left}><rect x="120" y="112" width="24" height="422" fill="url(#grain)" stroke="#8A5A2B" strokeWidth="2" /></motion.g>
              <motion.g style={right}><rect x="416" y="112" width="24" height="422" fill="url(#grain)" stroke="#8A5A2B" strokeWidth="2" /></motion.g>
              <motion.g style={{ ...top, ...fb }}><rect x="110" y="98" width="340" height="20" rx="2" fill="url(#grain)" stroke="#8A5A2B" strokeWidth="2" /></motion.g>
              <motion.g style={base}><rect x="116" y="520" width="328" height="18" fill="#3A3834" /></motion.g>
              <motion.g style={{ ...doorL, transformBox: 'fill-box', transformOrigin: 'left center' }}>
                <rect x="144" y="122" width="132" height="330" fill="url(#grain)" stroke="#8A5A2B" strokeWidth="2" />
                <rect x="258" y="250" width="7" height="74" rx="3.5" fill="#D8D8D5" />
              </motion.g>
              <motion.g style={{ ...doorR, transformBox: 'fill-box', transformOrigin: 'right center' }}>
                <rect x="288" y="122" width="128" height="330" fill="url(#grain)" stroke="#8A5A2B" strokeWidth="2" />
                <rect x="299" y="250" width="7" height="74" rx="3.5" fill="#D8D8D5" />
              </motion.g>
              <g fill="#D8D8D5" stroke="#1C1B19" strokeWidth="1.4">
                {SCREWS.map(([cx, cy], i) => (
                  <Screw key={i} p={p} i={i} cx={cx} cy={cy} />
                ))}
              </g>
              <motion.g style={level}>
                <rect x="210" y="68" width="140" height="24" rx="4" fill="#F2A93B" stroke="#1C1B19" strokeWidth="2" />
                <rect x="258" y="73" width="44" height="14" rx="7" fill="#E7F2C8" stroke="#1C1B19" strokeWidth="1.5" />
                <line x1="272" y1="73" x2="272" y2="87" stroke="#1C1B19" strokeWidth="1.2" />
                <line x1="288" y1="73" x2="288" y2="87" stroke="#1C1B19" strokeWidth="1.2" />
                <motion.circle cx="280" cy="80" r="5" fill="#9BC45A" style={{ x: bubbleX }} />
              </motion.g>
              <g stroke="#F2A93B" strokeWidth="2" fill="none">
                <motion.path d="M110 588 H450 M110 578 V598 M450 578 V598" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: dim }} />
                <motion.path d="M490 98 V538 M480 98 H500 M480 538 H500" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: dim }} />
              </g>
              <motion.g style={{ opacity: labels }} fontFamily="var(--font-roboto-mono), monospace" fontSize="16" fontWeight="700" fill="#F2A93B">
                <text x="280" y="620" textAnchor="middle">160 cm</text>
                <text x="512" y="324" transform="rotate(90 512 324)" textAnchor="middle">210 cm</text>
              </motion.g>
            </svg>
            <motion.div style={badge} className="absolute left-0 top-6 hidden items-center gap-3 rounded-xl bg-linho px-4 py-3 text-grafite shadow-2xl sm:flex">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8A5A2B" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="8" width="20" height="8" rx="1.5" />
                <rect x="9" y="10" width="6" height="4" rx="2" />
                <circle cx="12" cy="12" r="1" fill="#8A5A2B" />
              </svg>
              <span className="font-display text-[14px] font-extrabold uppercase leading-tight">
                No prumo.
                <br />
                No esquadro.
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
