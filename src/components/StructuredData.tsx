import { programs, type Program } from '../data/programs';

const site = 'https://kn0x.fit/';
const brand = {
  '@type': 'Organization',
  '@id': site + '#organization',
  name: 'KN0X-FIT',
  url: site,
  logo: site + 'media/kn0x-fit-logo.webp',
  description: 'Online fitness coaching with personalised workout and diet plans for home or gym training.',
  contactPoint: {
    '@type': 'ContactPoint', telephone: '+919380422603', contactType: 'customer service',
    url: site + 'contact/', availableLanguage: 'en'
  },
  sameAs: ['https://www.facebook.com/people/Knox-Fit/61575644117079/', 'https://www.instagram.com/kn0x.fit/', 'https://x.com/KN0X_FIT']
};

function offer(plan: Program) {
  return {
    '@type': 'Offer', url: new URL(plan.href, site).href, price: plan.price, priceCurrency: 'INR',
    itemOffered: { '@type': 'Service', name: plan.title, description: plan.description }
  };
}

type PageData = { title: string; description: string; url: string; datePublished: string; dateModified?: string };
type Props =
  | { type: 'organization' | 'website'; data?: object }
  | { type: 'page'; data: PageData }
  | { type: 'service'; data?: { plan?: Program } }
  | { type: 'article'; data: PageData & { author: string; image: string } };

function entity(props: Props) {
  switch (props.type) {
    case 'organization': return brand;
    case 'website': return {
      '@type': 'WebSite', '@id': site + '#website', name: brand.name, url: site,
      description: brand.description, publisher: { '@id': brand['@id'] }
    };
    case 'page': {
      const { title, ...rest } = props.data;
      return { '@type': rest.url === site + 'contact/' ? 'ContactPage' : 'WebPage', name: title, ...rest };
    }
    case 'service': {
      const plan = props.data?.plan;
      return {
        '@type': 'Service', provider: { '@id': brand['@id'] }, serviceType: 'Online fitness coaching',
        name: plan?.title ?? 'Online fitness coaching plans',
        url: plan ? new URL(plan.href, site).href : site + 'programs/',
        description: plan?.description ?? brand.description,
        ...(plan ? { offers: offer(plan) } : {
          hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Three-month coaching plans', itemListElement: programs.map(offer) }
        })
      };
    }
    case 'article': {
      const { title, author, url, image, description, datePublished, dateModified } = props.data;
      return {
        '@type': 'Article', headline: title, url, description, image, datePublished,
        ...(dateModified && { dateModified }),
        author: author === 'KN0X-FIT Team' ? { '@id': brand['@id'] } : { '@type': 'Person', name: author },
        publisher: { '@id': brand['@id'] }, mainEntityOfPage: { '@type': 'WebPage', '@id': url }
      };
    }
  }
}

export function StructuredData(props: Props) {
  const data = { '@context': 'https://schema.org', ...entity(props) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, '\\u003c')
  }} />;
}
