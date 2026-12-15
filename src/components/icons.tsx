import type { ToolIcon } from '@/lib/site';

type P = { size?: number; className?: string; stroke?: string; accent?: string };

/** Símbolo oficial do Manual de Marca (casa + móvel + régua). */
export function BrandSymbol({ size = 46, dark = true }: { size?: number; dark?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1000 1000" aria-hidden="true">
      <rect x="40" y="40" width="920" height="920" rx="170" fill={dark ? '#2E2C28' : '#1C1B19'} />
      <path d="M235 410 L500 205 L765 410" fill="none" stroke="#F2A93B" strokeWidth="58" strokeLinecap="square" />
      <path d="M350 420 V730 H650 V420" fill="none" stroke="#D8D8D5" strokeWidth="48" strokeLinejoin="round" />
      <path d="M405 730 V535 H595 V730" fill="none" stroke="#D8D8D5" strokeWidth="38" />
      <path d="M300 790 H700" stroke="#F2A93B" strokeWidth="26" strokeLinecap="round" />
      <path d="M340 790 v-28 M390 790 v-18 M440 790 v-28 M490 790 v-18 M540 790 v-28 M590 790 v-18 M640 790 v-28" stroke="#1C1B19" strokeWidth="12" />
    </svg>
  );
}

/** Parafusadeira: a broca gira e o corpo vibra no hover do .group */
export function DrillIcon({ size = 24, className, stroke = 'currentColor', accent }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path className="drill-body" d="M3 7.5h10.5a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H9.2l-1.1 7.5H5l1.1-7.5H3.8a.8.8 0 0 1-.8-.8V7.5z" />
      <path d="M15.5 9h1.8v3h-1.8" />
      <path className="drill-bit" d="M17.3 10.5H22.5" stroke={accent ?? stroke} strokeWidth={2.2} />
    </svg>
  );
}

export function ToolGlyph({ icon, size = 56 }: { icon: ToolIcon; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: '#1C1B19', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  switch (icon) {
    case 'drill':
      return (
        <svg {...common}>
          <path className="drill-body" d="M3 7.5h10.5a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H9.2l-1.1 7.5H5l1.1-7.5H3.8a.8.8 0 0 1-.8-.8V7.5z" />
          <path d="M15.5 9h1.8v3h-1.8" />
          <path className="drill-bit" d="M17.3 10.5H22.5" stroke="#8A5A2B" strokeWidth={2} />
          <path d="M6 17.5h2.4" stroke="#F2A93B" strokeWidth={2} />
        </svg>
      );
    case 'allen':
      return (
        <svg {...common}>
          <g className="tool-ico tool-turn">
            <path d="M7 3.5v10.5a2.5 2.5 0 0 0 2.5 2.5H20" strokeWidth={2.6} />
            <path d="M7 3.5l-1.2.7M20 16.5l.7 1.2" stroke="#8A5A2B" />
          </g>
          <circle cx="7" cy="20" r="1.6" stroke="#F2A93B" strokeWidth={1.8} />
        </svg>
      );
    case 'screwdriver':
      return (
        <svg {...common}>
          <g className="tool-ico tool-turn">
            <path d="M14.5 3.5l6 6-3 3-6-6z" fill="#F2A93B" />
            <path d="M11.5 9.5L4.8 16.2" />
            <path d="M4.8 16.2l-1.6 3.6 3.6-1.6" />
          </g>
          <path d="M3 21h4" stroke="#8A5A2B" />
        </svg>
      );
    case 'level':
      return (
        <svg {...common}>
          <rect x="2" y="8.5" width="20" height="7" rx="1.5" fill="#F2A93B" />
          <rect x="8.5" y="10.2" width="7" height="3.6" rx="1.8" fill="#fff" />
          <circle className="bubble" cx="12" cy="12" r="1.1" fill="#1C1B19" stroke="none" />
          <path d="M5 8.5v-2M19 8.5v-2" stroke="#8A5A2B" />
        </svg>
      );
    case 'tape':
      return (
        <svg {...common}>
          <path d="M2.5 7.5h9a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4h-5a4 4 0 0 1-4-4z" fill="#F2A93B" />
          <circle cx="8.5" cy="13" r="2.6" fill="#fff" />
          <g className="tool-ico tool-slide">
            <path d="M15.5 16.5h6v2h-6" fill="#F4EEE4" />
            <path d="M17.5 16.5v1M19.5 16.5v1" strokeWidth={1} />
          </g>
        </svg>
      );
    case 'hinge':
      return (
        <svg {...common}>
          <rect x="3.5" y="4" width="7" height="16" rx="1" />
          <g className="tool-ico tool-turn">
            <rect x="13.5" y="4" width="7" height="16" rx="1" fill="#F2A93B" />
          </g>
          <path d="M10.5 8h3M10.5 12h3M10.5 16h3" stroke="#8A5A2B" strokeWidth={2} />
          <circle cx="7" cy="7.5" r=".9" fill="#1C1B19" />
          <circle cx="7" cy="16.5" r=".9" fill="#1C1B19" />
        </svg>
      );
  }
}

export function HouseMini() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F2A93B" strokeWidth={2.2} aria-hidden="true">
      <path d="M3 11l9-7 9 7" />
      <path d="M6 10v10h12V10" stroke="#D8D8D5" />
    </svg>
  );
}

export function ChatIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <path d="M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 20l1.3-5A8.4 8.4 0 1 1 21 11.5z" />
    </svg>
  );
}
