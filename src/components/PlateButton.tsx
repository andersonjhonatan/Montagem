'use client';

import type { ReactNode } from 'react';
import { trackContact } from '@/lib/gtag';

type Props = {
  href: string;
  children: ReactNode;
  variant?: 'amber' | 'dark' | 'ghost';
  className?: string;
  track?: string;
};

/** Botão em forma de chapa parafusada: 4 parafusos nos cantos que giram no hover. */
export default function PlateButton({ href, children, variant = 'amber', className = '', track }: Props) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      className={`btn-plate btn-${variant} group ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={track ? () => trackContact(track) : undefined}
    >
      <i className="screw s1" />
      <i className="screw s2" />
      <i className="screw s3" />
      <i className="screw s4" />
      {children}
    </a>
  );
}
