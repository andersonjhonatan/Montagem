import PlateButton from './PlateButton';
import { BrandSymbol, DrillIcon } from './icons';
import { SITE } from '@/lib/site';

const LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#trabalhos', label: 'Trabalhos' },
  { href: '#orcamento', label: 'Orçamento' },
  { href: '#area', label: 'Onde atendo' },
];

export default function Header() {
  return (
    <header className="sticky top-4 z-40 border-b border-prata/10 bg-grafite/95 backdrop-blur">
      <nav className="mx-auto flex max-w-site items-center justify-between gap-4 px-5 py-3.5" aria-label="Navegação principal">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Seu Montador, início">
          <BrandSymbol size={46} />
          <span className="leading-none">
            <span className="block font-display text-[19px] font-black tracking-wide text-linho">SEU MONTADOR</span>
            <span className="mt-1 block font-display text-[10px] font-bold tracking-[.3em] text-ambar">MONTAGEM DE MÓVEIS</span>
          </span>
        </a>
        <div className="flex items-center gap-6 text-[15px] text-linho-300">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hidden hover:text-ambar md:inline">
              {l.label}
            </a>
          ))}
          <PlateButton href={SITE.waShortLink} track="header" className="!hidden !px-5 !py-3 !text-[13px] sm:!inline-flex">
            <DrillIcon size={22} />
            Orçamento
          </PlateButton>
        </div>
      </nav>
    </header>
  );
}
