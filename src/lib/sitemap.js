// Sitemap genereres ved hver bygging fra innholdsdataene (aldri håndskrevet).
// lastmod = oppføringens eget `updated`-felt.
import { site } from '@/config/site';
import { allPages } from '@/lib/content';

const group = (g) => allPages.filter((p) => !p.noindex && p.group === g).map((p) => ({ path: p.path, lastmod: p.updated }));
export const sitemapGroups = () => ({
  pages: [...group('core'), ...group('sport'), ...group('channels')],
  guides: group('guides'),
  posts: group('posts'),
});

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const xml = (body) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
const newest = (list) => list.map((e) => e.lastmod).filter(Boolean).sort().pop() || null;

export function urlsetResponse(name) {
  const list = sitemapGroups()[name];
  const rows = list.map((e) => `  <url><loc>${esc(site.url + e.path)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`);
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>`);
}

export function indexResponse() {
  const g = sitemapGroups();
  const rows = Object.entries(g).filter(([, l]) => l.length).map(([n, l]) => `  <sitemap><loc>${esc(`${site.url}/sitemap-${n}.xml`)}</loc>${newest(l) ? `<lastmod>${newest(l)}</lastmod>` : ''}</sitemap>`);
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</sitemapindex>`);
}
