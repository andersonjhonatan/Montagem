import Image from 'next/image';
import Reveal from './Reveal';
import PlateButton from './PlateButton';
import { DrillIcon, HouseMini, ToolGlyph } from './icons';
import { SERVICES, SITE } from '@/lib/site';

const EYEBROW = 'mb-4 inline-block pb-3 font-mono text-[13px] font-medium tracking-[.2em] ruler-b';
const H2 = 'font-display text-[clamp(34px,4.4vw,56px)] font-black uppercase leading-[.98] tracking-tight';

export function Marquee() {
  const words = [...SITE.areas, 'MONTAGEM', 'DESMONTAGEM', 'SUPORTE DE TV'].map((w) => w.toUpperCase());
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden border-y border-prata/10 bg-grafite-900 text-ambar" aria-hidden="true">
      <div className="marquee flex w-max items-center py-4 font-mono text-[14px] font-bold tracking-[.18em]">
        {row.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6">{w}</span>
            <span className="text-prata/40">┼</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="servicos" className="bp-light">
      <div className="mx-auto max-w-site px-5 py-28">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={`${EYEBROW} text-nogueira`}>01 / SERVIÇOS</p>
            <h2 className={H2}>
              Cada serviço,
              <br />a ferramenta certa.
            </h2>
          </div>
          <p className="max-w-[380px] text-[17px] leading-relaxed text-grafite/70">Passe o mouse ou toque nos cards: cada ferramenta mostra o que faz.</p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} as="article" delay={i * 0.06} className="card-lift group relative flex flex-col gap-4 rounded-2xl border border-linho-300 bg-white p-7">
              <span className="absolute right-6 top-6 font-mono text-[12px] text-nogueira">{s.n}</span>
              <ToolGlyph icon={s.icon} />
              <h3 className="font-display text-[22px] font-extrabold uppercase">{s.title}</h3>
              <p className="text-[16px] leading-relaxed text-grafite/70">{s.desc}</p>
              <ul className="mt-auto flex flex-col gap-2 border-t border-dashed border-linho-300 pt-4 font-mono text-[12.5px] text-nogueira">
                {s.items.map((it) => (
                  <li key={it}>+ {it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    t: 'Mande os detalhes',
    d: 'Qual móvel, a marca e, se puder, uma foto da caixa ou do manual.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#F2A93B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 3h10l4 4v14H5z" />
        <path d="M15 3v4h4" />
        <path d="M8 11h4v5H8zM14 11h2M14 13.5h2M14 16h2" stroke="#D8D8D5" />
      </svg>
    ),
  },
  {
    t: 'Combine o dia',
    d: 'Você recebe o orçamento e escolhe o melhor horário, de segunda a sábado.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#F2A93B" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3v18h18z" />
        <path d="M7 11v6h6z" stroke="#D8D8D5" />
        <path d="M3 7h2M3 11h2M3 15h2M7 21v-2M11 21v-2M15 21v-2" stroke="#D8D8D5" />
      </svg>
    ),
  },
  { t: 'Montado e conferido', d: 'Montagem, nivelamento, regulagem de portas e gavetas e tudo limpo no final.', icon: <DrillIcon size={40} stroke="#F2A93B" accent="#D8D8D5" /> },
];

export function HowItWorks() {
  return (
    <section className="bp-dark bg-grafite text-linho">
      <div className="mx-auto max-w-site px-5 py-28">
        <Reveal>
          <p className={`${EYEBROW} text-ambar`}>02 / COMO FUNCIONA</p>
          <h2 className={`${H2} mb-16`}>
            Três passos.
            <br />
            <span className="text-ambar">Zero dor de cabeça.</span>
          </h2>
        </Reveal>
        <div className="relative grid gap-10 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[8%] right-[8%] top-[38px] hidden h-px bg-ambar/70 md:block" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.12} className="relative flex flex-col items-start gap-4">
              <span className="group grid h-[76px] w-[76px] place-items-center rounded-2xl border border-prata/20 bg-grafite-800">{s.icon}</span>
              <span className="font-mono text-[13px] text-ambar">PASSO 0{i + 1}</span>
              <h3 className="font-display text-[22px] font-extrabold uppercase">{s.t}</h3>
              <p className="text-[16px] leading-relaxed text-linho-300">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="bg-grafite text-linho">
      <div className="mx-auto grid max-w-site items-center gap-14 px-5 py-28 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal className="relative mx-auto w-full max-w-[440px]">
          <div className="overflow-hidden rounded-3xl border border-prata/15">
            <Image
              src="/anderson-seu-montador.jpg"
              alt="Anderson, da Seu Montador, de camisa de trabalho com o símbolo da marca"
              width={1145}
              height={1374}
              sizes="(max-width: 1024px) 90vw, 440px"
              className="h-auto w-full"
            />
          </div>
          <i className="absolute -left-3 -top-3 h-10 w-10 border-l-[3px] border-t-[3px] border-ambar" />
          <i className="absolute -bottom-3 -right-3 h-10 w-10 border-b-[3px] border-r-[3px] border-ambar" />
        </Reveal>
        <Reveal className="flex flex-col gap-6" delay={0.1}>
          <p className={`${EYEBROW} self-start text-ambar`}>04 / QUEM MONTA</p>
          <h2 className={H2}>
            Olá! Sou o Anderson,
            <br />
            <span className="text-ambar">seu montador.</span>
          </h2>
          <p className="max-w-[560px] text-[18px] leading-relaxed text-linho-300">
            Trabalho com montagem e desmontagem de móveis. Chego com a ferramenta certa, confiro cada peça antes de começar e só vou embora com o móvel no
            prumo, as portas reguladas e o ambiente limpo.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ['PAGAMENTO', 'Pix, débito e crédito'],
              ['FERRAMENTAS', 'Todas por minha conta'],
              ['HORÁRIO', 'Seg a Sáb, 9h às 19h'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-prata/15 p-4">
                <span className="block font-mono text-[12px] text-ambar">{k}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function AreaList() {
  return (
    <Reveal className="flex flex-col gap-6">
      <p className={`${EYEBROW} self-start text-nogueira`}>06 / ONDE ATENDO</p>
      <h2 className="font-display text-[clamp(32px,4vw,52px)] font-black uppercase leading-[.98] tracking-tight">Montador de móveis em Cabedelo e João Pessoa.</h2>
      <p className="text-[17px] leading-relaxed text-grafite/75">
        Atendimento na sua casa em Intermares, Bessa, em toda Cabedelo, até Manaíra e bairros próximos. Não achou seu bairro? Chama no WhatsApp que eu
        confirmo.
      </p>
      <ul className="flex flex-wrap gap-3">
        {SITE.areas.map((a) => (
          <li key={a} className="flex items-center gap-2 rounded-lg bg-grafite px-4 py-3 font-semibold text-linho">
            <HouseMini />
            {a}
          </li>
        ))}
        <li className="flex items-center gap-2 rounded-lg border-[1.5px] border-grafite px-4 py-3 font-semibold">+ bairros próximos</li>
      </ul>
    </Reveal>
  );
}

export function Footer() {
  return (
    <footer className="bg-grafite-900 text-linho-300">
      <div className="mx-auto flex max-w-site flex-wrap justify-between gap-8 px-5 py-12 text-[15px]">
        <div className="flex flex-col gap-2">
          <span className="font-display text-[18px] font-black text-linho">SEU MONTADOR</span>
          <span>Montagem de móveis em Cabedelo e João Pessoa</span>
          <span>{SITE.hours}</span>
        </div>
        <div className="flex flex-col gap-2">
          <a className="hover:text-ambar" href={`tel:${SITE.phoneE164}`}>
            {SITE.phoneDisplay}
          </a>
          <a className="hover:text-ambar" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <a className="hover:text-ambar" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
            {SITE.instagramHandle}
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <span>© {new Date().getFullYear()} Seu Montador</span>
          <span>
            Desenvolvido por <strong className="text-ambar">Tresk Tecnologia</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function CtaButtons() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <PlateButton href={SITE.waShortLink} track="cta-final">
        <DrillIcon />
        Chamar no WhatsApp
      </PlateButton>
      <PlateButton href={`tel:${SITE.phoneE164}`} variant="ghost" track="cta-telefone">
        {SITE.phoneDisplay}
      </PlateButton>
    </div>
  );
}
