import Link from '@/components/Link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Blocks from '@/components/Blocks';
import FaqList from '@/components/FaqList';
import JsonLd from '@/components/JsonLd';
import { rich, plain } from '@/lib/rich';
import { relatedFor } from '@/lib/content';
import { closers } from '@/content/closers';
import { site, waLink, wa } from '@/config/site';
import * as S from '@/lib/seo';

const MONTHS = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
export const nbDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d}. ${MONTHS[m - 1]} ${y}`; };

export function schemaFor(page) {
  const nodes = [S.organization(), S.website(), S.webpage(page)];
  if (page.path !== '/') nodes.push(S.breadcrumb(page.crumbs));
  if (page.kind === 'post') nodes.push(S.blogPosting(page));
  if (page.group === 'guides' && page.path !== '/setup/') {
    nodes.push(S.techArticle(page));
    const sb = page.blocks.find((b) => b[0] === 'steps');
    if (sb) nodes.push(S.howTo({ name: page.h1, steps: sb[1].map((s) => [s[0], null, plain(s[1])]) }));
  }
  if (page.path === '/pricing/') nodes.push(S.productSchema());
  if (page.faq && page.faq.length) nodes.push(S.faqPage(page.faq.map((f) => ({ q: f.q, plain: plain(f.a) }))));
  return S.graph(...nodes);
}

export default function PageView({ page }) {
  const related = relatedFor(page);
  const dated = page.kind === 'post';
  return (
    <>
      <JsonLd data={schemaFor(page)} />
      <section className="nq-sec nq-top">
        <div className="nq-wrap nq-prose">
          <Breadcrumbs crumbs={page.crumbs} />
          <h1>{page.h1}</h1>
          <p className="nq-lead">{rich(page.lead)}</p>
          <p className="nq-dateline">
            {dated ? <>Publisert <time dateTime={page.published}>{nbDate(page.published)}</time>, oppdatert </> : 'Oppdatert '}
            <time dateTime={page.updated}>{nbDate(page.updated)}</time>
            {dated ? <> av <Link href="/about/">Kundeservice</Link></> : null}
          </p>
        </div>
      </section>
      <section className="nq-sec nq-sec--alt">
        <div className="nq-wrap nq-prose nq-body">
          <Blocks blocks={page.blocks} />
          {page.faq && page.faq.length ? (
            <>
              <h2>{page.faqTitle || 'Spørsmål og svar'}</h2>
              <FaqList items={page.faq} />
            </>
          ) : null}
          {page.sources && page.sources.length ? (
            <>
              <h2>Kilder</h2>
              <ul className="nq-list nq-sources">
                {page.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
              </ul>
            </>
          ) : null}
        </div>
      </section>
      {related.length ? (
        <section className="nq-sec">
          <div className="nq-wrap nq-prose">
            <h2>Les videre</h2>
            <ul className="nq-related">
              {related.map((r) => <li key={r.href}><Link href={r.href}>{r.text}</Link></li>)}
            </ul>
          </div>
        </section>
      ) : null}
      {page.closing ? (
        <section className="nq-sec nq-closing">
          <div className="nq-wrap nq-prose">
            <h2>{page.closing.h2}</h2>
            <p>{rich(page.closing.text)}{closers[page.path] ? ' ' + closers[page.path] : ''}</p>
            <p><a className="nq-cta" href={waLink(wa[page.closing.key || 'trial'])} target="_blank" rel="noopener noreferrer">{page.closing.label || 'Prøv gratis først'}</a></p>
            <p className="nq-sig">IPTV Norge 4K svarer på WhatsApp hele døgnet.</p>
          </div>
        </section>
      ) : null}
    </>
  );
}
