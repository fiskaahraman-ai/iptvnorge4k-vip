import { rich } from '@/lib/rich';
import Widget from '@/components/Widgets';
import { waLink, wa } from '@/config/site';

// Blokker: ['h2', tekst] ['h3', tekst] ['p', tekst] ['ul', [..]] ['ol', [..]] ['table', {caption, head, rows}]
// ['note', tekst] ['steps', [[tittel, tekst, ren-tekst]]] ['cta', {text, label, key}] ['facts', [[tall, tekst]]]
export default function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    const [t, v] = b;
    switch (t) {
      case 'h2': return <h2 key={i}>{v}</h2>;
      case 'h3': return <h3 key={i}>{v}</h3>;
      case 'p': return <p key={i}>{rich(v)}</p>;
      case 'ul': return <ul key={i} className="nq-list">{v.map((x, j) => <li key={j}>{rich(x)}</li>)}</ul>;
      case 'ol': return <ol key={i} className="nq-list nq-list--num">{v.map((x, j) => <li key={j}>{rich(x)}</li>)}</ol>;
      case 'note': return <aside key={i} className="nq-note"><p>{rich(v)}</p></aside>;
      case 'table':
        return (
          <div key={i} className="nq-scroll" role="region" aria-label={v.caption} tabIndex={0}>
            <table className="nq-table">
              <caption>{v.caption}</caption>
              <thead><tr>{v.head.map((h, j) => <th key={j} scope="col">{h}</th>)}</tr></thead>
              <tbody>{v.rows.map((r, j) => <tr key={j}>{r.map((c, k) => (k === 0 ? <th key={k} scope="row">{rich(c)}</th> : <td key={k}>{rich(c)}</td>))}</tr>)}</tbody>
            </table>
          </div>
        );
      case 'steps':
        return (
          <ol key={i} className="nq-steps">
            {v.map((s, j) => <li key={j}><strong>{s[0]}</strong><span>{rich(s[1])}</span></li>)}
          </ol>
        );
      case 'cta':
        return (
          <div key={i} className="nq-inline-cta">
            <p>{rich(v.text)}</p>
            <a className="nq-cta" href={waLink(wa[v.key || 'trial'])} target="_blank" rel="noopener noreferrer">{v.label || 'Prøv gratis først'}</a>
          </div>
        );
      case 'widget': return <div key={i} className="nq-widget"><Widget name={v[0]} arg={v[1]} /></div>;
      case 'facts':
        return <dl key={i} className="nq-facts">{v.map((f, j) => <div key={j}><dt>{f[0]}</dt><dd>{f[1]}</dd></div>)}</dl>;
      default: return null;
    }
  });
}
