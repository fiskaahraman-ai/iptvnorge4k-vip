import Link from '@/components/Link';
import { closers } from '@/content/closers';
import HeroMedia from '@/components/HeroMedia';
import PriceCards from '@/components/PriceCards';
import SportFinder from '@/components/SportFinder';
import Ticker from '@/components/Ticker';
import FaqList from '@/components/FaqList';
import JsonLd from '@/components/JsonLd';
import { rich } from '@/lib/rich';
import { schemaFor } from '@/components/PageView';
import { relatedFor } from '@/lib/content';
import { waLink, wa } from '@/config/site';

export default function HomeView({ page }) {
  const h = page.home;
  const related = relatedFor(page);
  return (
    <>
      <JsonLd data={schemaFor(page)} />
      <section className="nq-hero">
        <picture>
          <img className="nq-hero-img" src="/img/skibakke-natt-1600.webp" srcSet="/img/skibakke-natt-800.webp 800w, /img/skibakke-natt-1600.webp 1600w" sizes="100vw" width="1600" height="900" alt={h.heroAlt} fetchPriority="high" decoding="async" />
        </picture>
        <HeroMedia />
        <div className="nq-wrap">
          <div className="nq-hero-in">
            <h1>{page.h1}</h1>
            <p className="nq-lead">{rich(page.lead)}</p>
            <div className="nq-actions">
              <a className="nq-cta" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer">Prøv gratis først</a>
              <Link className="nq-cta nq-cta--line" href="/pricing/">Se prisene</Link>
            </div>
            <ul className="nq-facts">{h.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="nq-sec" id="priser">
        <div className="nq-wrap">
          <div className="nq-head-sec">
            <h2>{h.prices.h2}</h2>
            <p>{rich(h.prices.text)}</p>
          </div>
          <PriceCards />
          <p className="nq-after">{rich(h.prices.after)}</p>
        </div>
      </section>

      <section className="nq-sec nq-sec--alt" id="sport">
        <div className="nq-wrap">
          <div className="nq-head-sec">
            <h2>{h.finder.h2}</h2>
            <p>{rich(h.finder.text)}</p>
          </div>
          <SportFinder compact />
        </div>
      </section>

      <section className="nq-sec" id="kanaler">
        <div className="nq-wrap">
          <div className="nq-head-sec">
            <h2>{h.channels.h2}</h2>
            <p>{rich(h.channels.text)}</p>
          </div>
        </div>
        <Ticker />
        <div className="nq-wrap nq-after-ticker">
          <ul className="nq-cols">
            {h.channels.cols.map((c) => <li className="nq-col" key={c[0]}><h3>{c[0]}</h3><p>{rich(c[1])}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="nq-sec nq-sec--alt" id="enheter">
        <div className="nq-wrap">
          <div className="nq-head-sec">
            <h2>{h.devices.h2}</h2>
            <p>{rich(h.devices.text)}</p>
          </div>
          <ul className="nq-cols">
            {h.devices.cols.map((c) => <li className="nq-col" key={c[0]}><h3>{c[0]}</h3><p>{rich(c[1])}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="nq-sec" id="hvorfor">
        <div className="nq-wrap">
          <div className="nq-head-sec">
            <h2>{h.why.h2}</h2>
            <p>{rich(h.why.text)}</p>
          </div>
          <ul className="nq-cols">
            {h.why.cols.map((c) => <li className="nq-col" key={c[0]}><h3>{c[0]}</h3><p>{rich(c[1])}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="nq-sec nq-sec--alt" id="faq">
        <div className="nq-wrap nq-prose">
          <h2>{h.faqTitle}</h2>
          <FaqList items={page.faq} />
        </div>
      </section>

      {related.length ? (
        <section className="nq-sec">
          <div className="nq-wrap">
            <h2>Les videre</h2>
            <ul className="nq-related">{related.map((r) => <li key={r.href}><Link href={r.href}>{r.text}</Link></li>)}</ul>
          </div>
        </section>
      ) : null}

      <section className="nq-sec nq-closing">
        <div className="nq-wrap nq-prose">
          <h2>{page.closing.h2}</h2>
          <p>{rich(page.closing.text)} {closers['/']}</p>
          <p><a className="nq-cta" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer">Prøv gratis først</a></p>
        </div>
      </section>
    </>
  );
}
