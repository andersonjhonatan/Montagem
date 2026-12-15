import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import GoogleTag from '@/components/GoogleTag';
import { SITE } from '@/lib/site';

// Fontes do Manual de Marca, hospedadas no próprio site (sem requisição externa)
const montserrat = localFont({
  src: [
    { path: '../fonts/montserrat-latin-700-normal.woff2', weight: '700' },
    { path: '../fonts/montserrat-latin-800-normal.woff2', weight: '800' },
    { path: '../fonts/montserrat-latin-900-normal.woff2', weight: '900' },
  ],
  variable: '--font-montserrat',
  display: 'swap',
});
const inter = localFont({
  src: [
    { path: '../fonts/inter-latin-400-normal.woff2', weight: '400' },
    { path: '../fonts/inter-latin-500-normal.woff2', weight: '500' },
    { path: '../fonts/inter-latin-600-normal.woff2', weight: '600' },
    { path: '../fonts/inter-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-inter',
  display: 'swap',
});
const robotoMono = localFont({
  src: [
    { path: '../fonts/roboto-mono-latin-400-normal.woff2', weight: '400' },
    { path: '../fonts/roboto-mono-latin-500-normal.woff2', weight: '500' },
    { path: '../fonts/roboto-mono-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-roboto-mono',
  display: 'swap',
});

const title = 'Montador de Móveis em Cabedelo e João Pessoa | Seu Montador';
const description =
  'Montagem e desmontagem de móveis em Intermares, Bessa, Cabedelo e Manaíra. Ferramenta própria, acabamento conferido e orçamento rápido pelo WhatsApp.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: '%s | Seu Montador' },
  description,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: SITE.name,
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/og-seu-montador.jpg', width: 1200, height: 630, alt: 'Seu Montador — montagem de móveis em Cabedelo e João Pessoa' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-seu-montador.jpg'] },
  icons: { icon: '/brand/simbolo.svg' },
};

export const viewport: Viewport = { themeColor: '#1C1B19' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${inter.variable} ${robotoMono.variable}`}>
      <body className="overflow-x-hidden pt-4">
        {children}
        <GoogleTag />
      </body>
    </html>
  );
}
