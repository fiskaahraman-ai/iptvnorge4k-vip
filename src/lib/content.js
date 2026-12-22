import { corePages } from '@/content/core';
import { sportPages } from '@/content/sportpages';
import { channelPages } from '@/content/channelpages';
import { guidePages } from '@/content/guidepages';
import { posts } from '@/content/posts';
import { legalPages } from '@/content/legal';
import { homePage } from '@/content/home';
import { more } from '@/content/posts-more';

const HOME_CRUMB = { href: '/', label: 'Forsiden' };
const hubs = { sport: '/sport-pa-tv/', channels: '/channels/', guides: '/setup/', posts: '/blog/' };

const list = [
  ...[homePage, ...corePages].map((p) => ({ group: 'core', ...p })),
  ...sportPages.map((p) => ({ group: 'sport', ...p })),
  ...channelPages.map((p) => ({ group: 'channels', ...p })),
  ...guidePages.map((p) => ({ group: 'guides', ...p })),
  ...posts.map((p) => ({ group: 'posts', kind: 'post', ...p, blocks: [...p.blocks, ...(more[p.path] || [])] })),
  ...legalPages.map((p) => ({ group: 'legal', kind: 'legal', noindex: true, ...p })),
];

export const pageBy = Object.fromEntries(list.map((p) => [p.path, p]));

for (const p of list) {
  const hub = hubs[p.group === 'sport' ? 'sport' : p.group];
  p.crumbs = p.path === '/' ? [HOME_CRUMB]
    : hub && hub !== p.path ? [HOME_CRUMB, { href: hub, label: pageBy[hub].crumb }, { href: p.path, label: p.crumb }]
    : [HOME_CRUMB, { href: p.path, label: p.crumb }];
}

export const allPages = list;
export const childrenOf = (hubPath) => list.filter((p) => p.group === Object.keys(hubs).find((k) => hubs[k] === hubPath) && p.path !== hubPath);

// ---- Lenkegrafen: hver side får et "Les videre"-felt. Ankertekster hentes fra målsidens egne ankerlister. ----
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const ring = (group) => list.filter((p) => p.group === group).map((p) => p.path);

export function relatedFor(page) {
  if (page.noindex) return [];
  const out = [];
  const add = (path) => { if (path && path !== page.path && pageBy[path] && !out.includes(path)) out.push(path); };
  const r = ring(page.group);
  const i = r.indexOf(page.path);
  const hub = hubs[page.group === 'sport' ? 'sport' : page.group];
  if (hub && hub !== page.path) add(hub);
  if (r.length > 1) { add(r[(i + 1) % r.length]); add(r[(i + 2) % r.length]); }
  (page.extra || []).forEach(add);
  add('/pricing/'); add('/free-trial/'); add('/');
  const body = JSON.stringify(page.blocks || []) + JSON.stringify(page.faq || []);
  return out.filter((t) => !body.includes(`](${t})`)).map((t) => {
    const a = pageBy[t].anchors && pageBy[t].anchors.length ? pageBy[t].anchors : [pageBy[t].crumb];
    const tt = pageBy[t]; let text = a[hash(page.path) % a.length]; if (tt.kw && nk(text) === nk(tt.kw)) text = variantOf(tt, hash(page.path)); return { href: t, text };
  });
}

// ---- Ankertekster: nøyaktig fokusord brukes som anker bare første gang per mål; resten får en variant. ----
const nk = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9+ ]+/g, ' ').replace(/\s+/g, ' ').trim();
const SUF = {
  sport: ['og rettighetene', 'med datoer', 'i detalj', 'uke for uke'],
  guides: ['steg for steg', 'med alle trinnene', 'i detalj'],
  posts: ['forklart', 'i detalj', 'og hva du gjør'],
  channels: ['i kanallisten', 'og hva som går hvor', 'i detalj'],
  core: ['i detalj', 'forklart', 'og hva du får'],
};
export const variantOf = (target, seed = 0) => {
  const s = SUF[target.group] || SUF.core;
  return `${target.kw} ${s[seed % s.length]}`;
};
const exactUsed = {};
const fixLinks = (v) => {
  if (typeof v === 'string') {
    return v.replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, (m, label, href) => {
      const t = pageBy[href];
      if (!t || !t.kw || nk(label) !== nk(t.kw)) return m;
      exactUsed[href] = (exactUsed[href] || 0) + 1;
      if (exactUsed[href] === 1) return m;
      return `[${variantOf(t, exactUsed[href])}](${href})`;
    });
  }
  if (Array.isArray(v)) return v.map(fixLinks);
  if (v && typeof v === 'object') { for (const k of Object.keys(v)) v[k] = fixLinks(v[k]); return v; }
  return v;
};
for (const p of list) { p.blocks = fixLinks(p.blocks); p.faq = fixLinks(p.faq); p.lead = fixLinks(p.lead); if (p.closing) p.closing = fixLinks(p.closing); }
