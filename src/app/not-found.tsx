import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-grafite px-5 text-center text-linho">
      <div className="flex max-w-md flex-col items-center gap-5">
        <p className="font-mono text-ambar">404 cm · fora da medida</p>
        <h1 className="font-display text-3xl font-black uppercase">Página não encontrada.</h1>
        <Link href="/" className="btn-plate btn-amber">
          Voltar para o início
        </Link>
      </div>
    </main>
  );
}
