import Link from '@/components/Link';

export const metadata = { title: 'Fant ikke siden | IPTV Norge 4K', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="nq-sec">
      <div className="nq-wrap nq-prose">
        <h1>Vi fant ikke siden</h1>
        <p className="nq-lead">Adressen kan ha endret seg, eller det er en skrivefeil i den. Disse sidene er et godt sted å starte.</p>
        <p><Link className="nq-cta" href="/">Til forsiden</Link> <Link className="nq-cta nq-cta--line" href="/pricing/">Se prisene</Link></p>
      </div>
    </section>
  );
}
