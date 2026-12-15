'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { DrillIcon } from './icons';
import Reveal from './Reveal';
import { trackContact } from '@/lib/gtag';
import { waLink } from '@/lib/site';

const TIPOS = ['Guarda-roupa', 'Cama ou beliche', 'Cozinha', 'Rack ou painel', 'Escrivaninha', 'Outro móvel'];
const BAIRROS = ['Intermares', 'Bessa', 'Cabedelo', 'Manaíra', 'Outro bairro'];

function Chips({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <motion.button key={o} type="button" className="chip" aria-pressed={o === value} onClick={() => onChange(o)} whileTap={{ scale: 0.92 }}>
            {o}
          </motion.button>
        ))}
      </div>
    </fieldset>
  );
}

export default function QuoteBuilder() {
  const [tipo, setTipo] = useState(TIPOS[0]);
  const [bairro, setBairro] = useState(BAIRROS[0]);
  const [qtd, setQtd] = useState(1);
  const msg = `Olá, Anderson! Vim pelo site e quero orçamento para montar ${qtd}x ${tipo.toLowerCase()} em ${bairro}.`;

  return (
    <section id="orcamento" className="bp-light px-5 py-28">
      <Reveal className="mx-auto grid max-w-site gap-12 rounded-3xl border-2 border-grafite bg-white p-8 shadow-[10px_10px_0_#1C1B19] md:p-12 lg:grid-cols-[.85fr_1.15fr]">
        <div className="flex flex-col gap-5">
          <p className="inline-block self-start pb-3 font-mono text-[13px] font-medium tracking-[.2em] text-nogueira ruler-b">05 / ORÇAMENTO RÁPIDO</p>
          <h2 className="font-display text-[clamp(32px,3.6vw,46px)] font-black uppercase leading-[.98] tracking-tight">Monte seu pedido em 10 segundos.</h2>
          <p className="text-[17px] leading-relaxed text-grafite/70">Escolha o móvel, a quantidade e o bairro. A mensagem já vai pronta para o WhatsApp.</p>
        </div>
        <div className="flex flex-col gap-7">
          <Chips label="Qual móvel?" options={TIPOS} value={tipo} onChange={setTipo} />
          <div className="flex flex-wrap gap-8">
            <fieldset>
              <legend className="mb-3 font-semibold">Quantidade</legend>
              <div className="flex items-center overflow-hidden rounded-xl border-[1.5px] border-linho-300">
                <button type="button" aria-label="Diminuir quantidade" onClick={() => setQtd((q) => Math.max(1, q - 1))} className="grid h-[52px] w-[52px] place-items-center bg-linho text-[22px] hover:bg-linho-200">
                  −
                </button>
                <motion.output key={qtd} initial={{ scale: 1.35 }} animate={{ scale: 1 }} className="w-16 text-center font-mono text-[22px] font-bold" aria-live="polite">
                  {qtd}
                </motion.output>
                <button type="button" aria-label="Aumentar quantidade" onClick={() => setQtd((q) => Math.min(20, q + 1))} className="grid h-[52px] w-[52px] place-items-center bg-linho text-[22px] hover:bg-linho-200">
                  +
                </button>
              </div>
            </fieldset>
            <div className="flex-1">
              <Chips label="Bairro" options={BAIRROS} value={bairro} onChange={setBairro} />
            </div>
          </div>
          <div className="rounded-xl border border-dashed border-carvalho bg-linho p-5 text-[16px] leading-relaxed text-grafite/80">“{msg}”</div>
          <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={() => trackContact('orcamento-rapido')} className="btn-plate btn-dark group self-start">
            <i className="screw s1" />
            <i className="screw s2" />
            <i className="screw s3" />
            <i className="screw s4" />
            <DrillIcon accent="#F2A93B" />
            Enviar no WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}
