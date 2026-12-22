import Link from '@/components/Link';
import PriceCards from '@/components/PriceCards';
import SportFinder from '@/components/SportFinder';
import Ticker from '@/components/Ticker';
import { plans, kr } from '@/config/site';
import { childrenOf, variantOf } from '@/lib/content';

export function AllPrices() {
  return (
    <div className="nq-scroll" role="region" aria-label="Alle ni priser" tabIndex={0}>
      <table className="nq-table nq-table--prices">
        <caption>Alle priser for IPTV Norge 4K, per periode og antall skjermer</caption>
        <thead>
          <tr><th scope="col">Skjermer</th>{plans.map((p) => <th key={p.id} scope="col">{p.name}</th>)}</tr>
        </thead>
        <tbody>
          {[1, 2, 3].map((s) => (
            <tr key={s}>
              <th scope="row">{s} {s === 1 ? 'skjerm' : 'skjermer'}</th>
              {plans.map((p) => <td key={p.id}>{kr(p.prices[s])} <small>totalt</small></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const cardText = (m) => { const t = m.replace(/^IPTV Norge 4K: /, ''); return t.charAt(0).toUpperCase() + t.slice(1); };
const norm = (x) => x.toLowerCase().replace(/[^a-z0-9æøå ]+/g, ' ').replace(/\s+/g, ' ').trim();
const cardTitle = (k) => { const t = k.card ? k.card[0] : k.crumb; return k.kw && norm(t) === norm(k.kw) ? variantOf(k, 0) : t; };

export function Grid({ hub }) {
  const kids = childrenOf(hub);
  return (
    <ul className="nq-grid">
      {kids.map((k) => (
        <li key={k.path}>
          <h3><Link href={k.path}>{cardTitle(k)}</Link></h3>
          <p>{k.card ? k.card[1] : cardText(k.meta)}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Widget({ name, arg }) {
  switch (name) {
    case 'finder': return <SportFinder />;
    case 'prices': return <PriceCards />;
    case 'allprices': return <AllPrices />;
    case 'grid': return <Grid hub={arg} />;
    case 'ticker': return <Ticker />;
    default: return null;
  }
}
