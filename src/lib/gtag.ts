declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const ADS_ID = 'AW-404119033';

/**
 * Registra o clique no WhatsApp/telefone. Para virar conversão no Google Ads,
 * crie a ação de conversão no painel e preencha NEXT_PUBLIC_ADS_WA_LABEL
 * com o rótulo dela (ex.: "AbCdEf123").
 */
export function trackContact(origin: string) {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', 'contato_whatsapp', { origem: origin });
  const label = process.env.NEXT_PUBLIC_ADS_WA_LABEL;
  if (label) window.gtag('event', 'conversion', { send_to: `${ADS_ID}/${label}` });
}
