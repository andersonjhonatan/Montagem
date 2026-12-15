# Seu Montador — site

Site do Seu Montador, montador de móveis em Cabedelo e João Pessoa (Intermares, Bessa, Cabedelo, Manaíra).

- Next.js 15 + React 19 + TypeScript
- Tailwind CSS
- Motion (Framer Motion) para as animações: o guarda-roupa que se monta com a rolagem, a trena de progresso, os parafusos dos botões e os ícones de ferramenta

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção (lint + tipos)
```

## Variáveis de ambiente (opcionais)

| Variável | Para quê |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL oficial (ex.: `https://www.seumontador.com.br`). Usada no canonical, sitemap e dados estruturados. |
| `NEXT_PUBLIC_ADS_WA_LABEL` | Rótulo da conversão do Google Ads para cliques no WhatsApp. |

Regras do projeto, marca e checklists: veja `CLAUDE.md`.
