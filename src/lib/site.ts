export const SITE = {
  name: 'Seu Montador',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://montagem.vercel.app',
  phoneDisplay: '(83) 9 8891-3749',
  phoneE164: '+5583988913749',
  waNumber: '5583988913749',
  waShortLink: 'https://contate.me/montadorseu',
  email: 'montadorseu@gmail.com',
  instagram: 'https://www.instagram.com/montadorseu/',
  instagramHandle: '@montadorseu',
  hours: 'Seg a Sáb · 9h às 19h',
  tagline: 'No prumo. No esquadro. Com cuidado.',
  areas: ['Intermares', 'Bessa', 'Cabedelo', 'Manaíra'],
};

export const waLink = (text: string) => `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(text)}`;

export type ToolIcon = 'drill' | 'allen' | 'screwdriver' | 'level' | 'tape' | 'hinge';

export const SERVICES: { n: string; title: string; desc: string; items: string[]; icon: ToolIcon }[] = [
  { n: '01', title: 'Montagem', icon: 'drill', desc: 'Guarda-roupas, camas, cômodas, racks, cozinhas e escritório, seguindo o manual do fabricante.', items: ['nivelamento e esquadro', 'regulagem de portas e gavetas'] },
  { n: '02', title: 'Desmontagem', icon: 'allen', desc: 'Para mudança ou reforma, com ferragens separadas e identificadas por móvel.', items: ['peças numeradas', 'remontagem no endereço novo'] },
  { n: '03', title: 'Manutenção', icon: 'screwdriver', desc: 'Móvel balançando, porta caída ou gaveta travando: reaperto, troca de peça e ajuste.', items: ['troca de corrediças e puxadores', 'estrutura reapertada'] },
  { n: '04', title: 'Suporte de TV', icon: 'level', desc: 'Suporte fixo ou articulado na altura certa para o seu sofá, nivelado e bem fixado.', items: ['altura definida com você', 'fixação adequada à parede'] },
  { n: '05', title: 'Cortinas', icon: 'tape', desc: 'Varões, trilhos e persianas medidos no local e instalados no prumo.', items: ['medição no local', 'alinhamento conferido'] },
  { n: '06', title: 'Dobradiças', icon: 'hinge', desc: 'Ajuste e troca de dobradiças para portas que raspam, caem ou não fecham.', items: ['diagnóstico na hora', 'portas alinhadas'] },
];

export const WORKS: { src: string; label: string; tag: string }[] = [
  { src: '/trabalhos/01.jpg', label: 'Guarda-roupa com espelho', tag: 'QUARTO' },
  { src: '/trabalhos/02.jpg', label: 'Escrivaninha com estante', tag: 'ESCRITÓRIO' },
  { src: '/trabalhos/03.jpg', label: 'Painel de TV', tag: 'SALA' },
  { src: '/trabalhos/04.jpg', label: 'Cozinha', tag: 'COZINHA' },
  { src: '/trabalhos/05.jpg', label: 'Guarda-roupa de correr', tag: 'QUARTO' },
  { src: '/trabalhos/06.jpg', label: 'Buffet', tag: 'SALA' },
  { src: '/trabalhos/07.jpg', label: 'Bicama', tag: 'QUARTO' },
  { src: '/trabalhos/08.jpg', label: 'Mesa de jantar', tag: 'SALA' },
  { src: '/trabalhos/09.jpg', label: 'Cômoda', tag: 'QUARTO' },
  { src: '/trabalhos/10.jpg', label: 'Cozinha compacta', tag: 'COZINHA' },
  { src: '/trabalhos/11.jpg', label: 'Mesa com banco', tag: 'COZINHA' },
  { src: '/trabalhos/12.jpg', label: 'Roupeiro branco', tag: 'QUARTO' },
  { src: '/trabalhos/13.jpg', label: 'Mesa com cadeiras', tag: 'SALA' },
  { src: '/trabalhos/14.jpg', label: 'Balcão', tag: 'QUARTO' },
];

export const FAQS: { q: string; a: string }[] = [
  { q: 'Preciso ter ferramenta em casa?', a: 'Não. Levo todas as ferramentas necessárias para a montagem.' },
  { q: 'Quais formas de pagamento?', a: 'Pix, cartão de débito e cartão de crédito.' },
  { q: 'Qual o horário de atendimento?', a: 'De segunda a sábado, das 9h às 19h.' },
  { q: 'Você desmonta para mudança?', a: 'Sim. Desmonto, separo as ferragens por móvel e posso remontar no endereço novo.' },
  { q: 'Quais bairros você atende?', a: 'Intermares, Bessa, toda Cabedelo, Manaíra e bairros próximos de João Pessoa. Se o seu não estiver na lista, chama no WhatsApp que eu confirmo.' },
];
