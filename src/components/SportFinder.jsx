'use client';
import { useState, useTransition, ViewTransition } from 'react';
import Link from '@/components/Link';
import { sports } from '@/content/sport';
import { waLink, wa } from '@/config/site';

// Signaturelement: "Hvor går kampen?". Velg sport, få rettighetshaver, neste datoer og kanalgruppe i listen.
export default function SportFinder({ compact = false }) {
  const [id, setId] = useState(sports[0].id);
  const [, start] = useTransition();
  const s = sports.find((x) => x.id === id);
  return (
    <div className={`nq-finder${compact ? ' nq-finder--compact' : ''}`}>
      <div className="nq-finder-chips" role="radiogroup" aria-label="Velg sport">
        {sports.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={id === x.id} className={`nq-chip${id === x.id ? ' nq-valgt' : ''}`} onClick={() => start(() => setId(x.id))}>
            {x.name}
          </button>
        ))}
      </div>
      <ViewTransition key={s.id} default="nq-swap">
        <div className="nq-finder-out" aria-live="polite">
          <h3>{s.name}: der går den i Norge</h3>
          <dl>
            <div><dt>Rettighetshaver</dt><dd>{s.holder}</dd></div>
            <div><dt>Slik sendes den</dt><dd>{s.where}</dd></div>
            <div><dt>I kanallisten din</dt><dd><Link href={s.groupHref}>{s.group}</Link></dd></div>
          </dl>
          <ul className="nq-dates">
            {s.dates.slice(0, compact ? 3 : 5).map((d, i) => (
              <li key={i}><b>{d[0]}</b><span>{d[1]}</span><em>{d[2]}</em></li>
            ))}
          </ul>
          <div className="nq-finder-act">
            <a className="nq-cta" href={waLink(`${wa.sport}${s.name}.`)} target="_blank" rel="noopener noreferrer">Prøv {s.name.toLowerCase()} gratis først</a>
            <Link className="nq-link" href={s.href}>Alle detaljer om {s.name.toLowerCase()}</Link>
          </div>
        </div>
      </ViewTransition>
    </div>
  );
}
