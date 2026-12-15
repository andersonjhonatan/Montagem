import Header from '@/components/Header';
import HeroAssembly from '@/components/HeroAssembly';
import TapeProgress from '@/components/TapeProgress';
import Gallery from '@/components/Gallery';
import QuoteBuilder from '@/components/QuoteBuilder';
import Faq from '@/components/Faq';
import FinalCta from '@/components/FinalCta';
import WhatsFab from '@/components/WhatsFab';
import { About, AreaList, CtaButtons, Footer, HowItWorks, Marquee, Services } from '@/components/Sections';
import { FAQS, SERVICES, SITE } from '@/lib/site';

// Dados estruturados para o Google entender o negócio local (SEO local)
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'HomeAndConstructionBusiness',
      '@id': `${SITE.url}/#negocio`,
      name: SITE.name,
      description: 'Montagem e desmontagem de móveis em Cabedelo e João Pessoa.',
      url: SITE.url,
      image: `${SITE.url}/og-seu-montador.jpg`,
      logo: `${SITE.url}/brand/simbolo.svg`,
      telephone: SITE.phoneE164,
      email: SITE.email,
      sameAs: [SITE.instagram],
      priceRange: '$$',
      paymentAccepted: 'Pix, Cartão de débito, Cartão de crédito',
      address: { '@type': 'PostalAddress', addressLocality: 'Cabedelo', addressRegion: 'PB', addressCountry: 'BR' },
      areaServed: [
        { '@type': 'Place', name: 'Intermares, Cabedelo - PB' },
        { '@type': 'Place', name: 'Cabedelo - PB' },
        { '@type': 'Place', name: 'Bessa, João Pessoa - PB' },
        { '@type': 'Place', name: 'Manaíra, João Pessoa - PB' },
      ],
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '19:00' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Serviços',
        itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.desc } })),
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <TapeProgress />
      <Header />
      <main>
        <HeroAssembly />
        <Marquee />
        <Services />
        <HowItWorks />
        <Gallery />
        <About />
        <QuoteBuilder />
        <section id="area" className="bg-linho-200">
          <div className="mx-auto grid max-w-site gap-14 px-5 py-28 lg:grid-cols-2">
            <AreaList />
            <Faq />
          </div>
        </section>
        <FinalCta>
          <CtaButtons />
        </FinalCta>
      </main>
      <Footer />
      <WhatsFab />
    </>
  );
}
