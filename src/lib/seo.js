import { site, plans } from '@/config/site';

export function buildMetadata(page) {
  const url = site.url + page.path;
  const og = `${site.url}/og/iptv-norge-4k.jpg`;
  return {
    title: { absolute: page.title },
    description: page.meta,
    alternates: { canonical: url },
    robots: page.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: page.kind === 'post' ? 'article' : 'website',
      siteName: site.name,
      title: page.title,
      description: page.meta,
      url,
      locale: 'nb_NO',
      images: [{ url: og, width: 1200, height: 630, alt: 'IPTV Norge 4K: sport, kanaler og filmer på alle skjermer' }],
    },
    twitter: { card: 'summary_large_image', title: page.title, description: page.meta, images: [og] },
  };
}

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.name,
  alternateName: [...site.alternateNames],
  url: site.url + '/',
  logo: `${site.url}/icon.svg`,
  description: 'IPTV Norge 4K selger IPTV-abonnement for norske husstander, med 3, 6 eller 12 måneder, gratis prøve og hjelp på WhatsApp.',
  areaServed: 'NO',
  availableLanguage: 'nb',
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: site.url + '/',
  name: site.name,
  alternateName: site.alternateNames,
  publisher: { '@id': ORG_ID },
  inLanguage: 'nb-NO',
});

export const webpage = (page) => ({
  '@type': page.kind === 'contact' ? 'ContactPage' : 'WebPage',
  '@id': `${site.url}${page.path}#webpage`,
  url: site.url + page.path,
  name: page.title,
  description: page.meta,
  isPartOf: { '@id': SITE_ID },
  inLanguage: 'nb-NO',
  dateModified: page.updated,
});

export const breadcrumb = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: site.url + c.href })),
});

export const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.plain } })),
});

export const howTo = ({ name, steps }) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s[0], text: s[2] })),
});

const articleBase = (page, type) => ({
  '@type': type,
  '@id': `${site.url}${page.path}#article`,
  headline: page.h1,
  description: page.meta,
  datePublished: page.published,
  dateModified: page.updated,
  mainEntityOfPage: { '@id': `${site.url}${page.path}#webpage` },
  author: { '@type': 'Organization', name: 'Kundeservice IPTV Norge 4K', url: `${site.url}/about/` },
  publisher: { '@id': ORG_ID },
  image: `${site.url}/og/iptv-norge-4k.jpg`,
  inLanguage: 'nb-NO',
});
export const blogPosting = (page) => articleBase(page, 'BlogPosting');
export const techArticle = (page) => articleBase(page, 'TechArticle');

export const productSchema = () => {
  const offers = [];
  for (const p of plans) for (const s of [1, 2, 3]) {
    offers.push({ '@type': 'Offer', name: `${s} ${s === 1 ? 'skjerm' : 'skjermer'}, ${p.name}`, price: p.prices[s], priceCurrency: 'NOK', availability: 'https://schema.org/InStock', url: `${site.url}/pricing/` });
  }
  return {
    '@type': 'Product',
    '@id': `${site.url}/pricing/#product`,
    name: 'IPTV Norge 4K abonnement',
    description: 'IPTV-abonnement med over 40 000 kanaler, over 200 000 filmer og serier, 4K og FHD, TV-guide og hjelp på WhatsApp. Fra 3 til 12 måneder, 1, 2 eller 3 skjermer.',
    brand: { '@id': ORG_ID },
    offers,
  };
};

export const itemList = (name, items) => ({
  '@type': 'ItemList',
  name,
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: site.url + it.href })),
});

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
