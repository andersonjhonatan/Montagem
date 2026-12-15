# CLAUDE.md — Seu Montador

Site do **Seu Montador** (montagem de móveis em Cabedelo e João Pessoa — Intermares, Bessa, Cabedelo, Manaíra). Desenvolvido pela Tresk Tecnologia.

## Stack (não trocar)

- Next.js 15 (App Router) + React 19 + TypeScript estrito
- **Tailwind CSS em tudo** — nada de CSS Modules ou arquivos de CSS soltos. Classes reutilizáveis ficam em `@layer components` no `src/app/globals.css`.
- Animações: **Motion** (`motion/react`, o Framer Motion atual). Sempre respeitar `useReducedMotion`.
- Se um dia houver banco de dados: Prisma + PostgreSQL (nunca outro ORM).

## Marca (Manual de Marca v1)

- Cores: grafite `#1C1B19`, âmbar `#F2A93B` (destaque, nunca dominante), prata `#D8D8D5`, linho `#F4EEE4`, carvalho `#B8834F`, nogueira `#8A5A2B`. Já estão no `tailwind.config.ts`.
- Fontes (auto-hospedadas em `src/fonts`): Montserrat 700–900 nos títulos, Inter no texto, Roboto Mono em medidas e rótulos.
- Âmbar não é cor de texto sobre fundo claro (contraste baixo): use nogueira.
- Ícones são ferramentas de montagem (parafusadeira, chave allen, chave de fenda, nível, trena, dobradiça) — ver `src/components/icons.tsx`. Botões são "chapas parafusadas" (`.btn-plate`).
- Assinatura: "No prumo. No esquadro. Com cuidado."
- Nunca usar foto de banco de imagem: só trabalhos reais (`public/trabalhos`) e a foto oficial do Anderson.

## Onde mexer

- Textos, serviços, fotos da galeria, FAQ, telefone e bairros: `src/lib/site.ts` (fonte única).
- SEO: `src/app/layout.tsx` (metadata), JSON-LD em `src/app/page.tsx`, `sitemap.ts`, `robots.ts`.
- Defina `NEXT_PUBLIC_SITE_URL` na Vercel quando o domínio próprio estiver no ar (canonical, sitemap e JSON-LD usam essa URL).
- Conversão do Google Ads no WhatsApp: defina `NEXT_PUBLIC_ADS_WA_LABEL` com o rótulo da ação de conversão (ver `src/lib/gtag.ts`).

## Os 5 passos de segurança (aplicados a este site)

1. **Trava em toda tabela (RLS)** — o site não tem banco hoje. Se ganhar formulário/agenda com banco, toda tabela nasce com RLS/política de acesso.
2. **Regra no servidor** — cabeçalhos de segurança em `next.config.mjs` (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy). Nenhum segredo no front; só variáveis `NEXT_PUBLIC_*` não sensíveis.
3. **Backup** — o código vive no GitHub; a Vercel guarda os deploys anteriores (rollback em 1 clique). Fotos originais ficam no repositório.
4. **Limite de uso** — não há API própria. Se criar rota de API/formulário, adicionar rate limit (ex.: Upstash) e validação no servidor.
5. **Monitor de erro** — `src/app/error.tsx` registra a falha e oferece saída pelo WhatsApp. Próximo passo: conectar Sentry ou Vercel Observability.

## Checklist de velocidade (30 itens) — o que se aplica aqui

Feito: página 100% estática (SSG); imagens via `next/image` em **AVIF/WebP** com `sizes` corretos e lazy-load; fontes locais com `display: swap` (sem request externo); cache longo (`immutable`) em `/trabalhos` e `/brand`; Google Tag com `afterInteractive`; JS mínimo (só seções interativas são client components); animações só com `transform`/`opacity`; `prefers-reduced-motion` respeitado; sem bibliotecas de ícones (SVG inline).

Não se aplica enquanto não houver backend: cache Redis, N+1, índices de banco, fila, paginação, skeleton de dados remotos. Ao criar backend, seguir o checklist completo.

## Regras de trabalho

- Rodar `npm run build` (inclui lint e checagem de tipos) antes de qualquer PR.
- Nunca dar push direto na `main` (é produção na Vercel): sempre branch + PR, conferir o preview.
- Textos em português do Brasil, tom direto e próximo ("Comprou o móvel? Deixa que eu monto.").
