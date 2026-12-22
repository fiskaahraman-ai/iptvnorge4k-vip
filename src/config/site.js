// Faste fakta for IPTV Norge 4K. Kun bekreftede fakta (eier, 21. desember 2026).
export const site = {
  name: 'IPTV Norge 4K',
  url: 'https://www.iptvnorge4k.vip',
  domain: 'iptvnorge4k.vip',
  alternateNames: ['IPTVNorge4K', 'IPTV Norge4K', 'iptvnorge4k', 'iptvnorge4k.vip'],
  whatsapp: '212753936672', // kun i wa.me-lenker, aldri som tekst
  published: '2026-12-21',
  updated: '2026-12-21',
  refundDays: 5,
};

export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const wa = {
  trial: 'Hei! Jeg vil teste IPTV Norge 4K gratis før jeg betaler. Vi ser på dette antallet skjermer: ; enheten min er: ',
  help: 'Hei! Jeg trenger hjelp med abonnementet mitt. Problemet er: ',
  general: 'Hei! Jeg har et spørsmål om IPTV Norge 4K: ',
  order: 'Hei! Jeg vil bestille IPTV Norge 4K. Jeg velger: ',
  sport: 'Hei! Jeg vil teste sport før jeg betaler. Jeg vil se: ',
};

// 1/2/3 skjermer x 3/6/12 måneder (kr). Alle priser vises som tekst på /pricing/.
export const plans = [
  { id: '3', months: 3, name: '3 måneder', prices: { 1: 299, 2: 539, 3: 749 } },
  { id: '6', months: 6, name: '6 måneder', prices: { 1: 499, 2: 899, 3: 1249 } },
  { id: '12', months: 12, name: '12 måneder', prices: { 1: 799, 2: 1439, 3: 1999 }, featured: true },
];

export const kr = (n) => 'kr ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const perMonth = (price, months) => kr(price / months);

export const nav = {
  main: [
    { href: '/pricing/', label: 'Priser' },
    { href: '/sport-pa-tv/', label: 'Sport' },
    { href: '/channels/', label: 'Kanaler' },
    { href: '/setup/', label: 'Installasjon' },
    { href: '/blog/', label: 'Guider' },
    { href: '/about/', label: 'Om oss' },
  ],
  more: [
    { href: '/free-trial/', label: 'Gratis prøve' },
    { href: '/faq/', label: 'Spørsmål og svar' },
    { href: '/contact/', label: 'Kontakt' },
  ],
  policies: [
    { href: '/vilkar/', label: 'Vilkår' },
    { href: '/personvern/', label: 'Personvern' },
    { href: '/refusjon/', label: 'Refusjon' },
  ],
};
