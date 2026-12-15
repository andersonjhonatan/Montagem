'use client';

import { useEffect } from 'react';
import { SITE } from '@/lib/site';

// Monitor de erro (passo 5): registra a falha e mostra uma saída ao cliente.
// Para receber alertas, conecte o Sentry e chame Sentry.captureException(error) aqui.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('[seu-montador] erro na página', error.digest ?? '', error);
  }, [error]);

  return (
    <main className="grid min-h-screen place-items-center bg-grafite px-5 text-center text-linho">
      <div className="flex max-w-md flex-col items-center gap-5">
        <h1 className="font-display text-3xl font-black uppercase">Algo saiu do esquadro.</h1>
        <p className="text-linho-300">Tente de novo ou fale direto comigo no WhatsApp.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn-plate btn-ghost">
            Tentar de novo
          </button>
          <a href={SITE.waShortLink} className="btn-plate btn-amber">
            WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
