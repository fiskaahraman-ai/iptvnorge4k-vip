'use client';
import { useState } from 'react';
import { plans, kr, perMonth, waLink, wa } from '@/config/site';

const feats = (n) => [
  `${n} ${n === 1 ? 'skjerm' : 'skjermer'} samtidig`,
  '40 000+ kanaler og 200 000+ filmer og serier',
  '4K og FHD, TV-guide (EPG), Xtream og M3U',
  'Gratis prøve før du betaler',
  '5 dagers refusjon ved uløste tekniske problemer',
  'Hjelp 24/7 på WhatsApp',
];

export default function PriceCards({ initial = 1 }) {
  const [screens, setScreens] = useState(initial);
  return (
    <div className="nq-prices">
      <div className="nq-switch" role="radiogroup" aria-label="Antall skjermer">
        {[1, 2, 3].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={screens === n} className={`nq-chip${screens === n ? ' nq-valgt' : ''}`} onClick={() => setScreens(n)}>
            {n} {n === 1 ? 'skjerm' : 'skjermer'}
          </button>
        ))}
      </div>
      <div className="nq-plan-grid">
        {plans.map((p) => {
          const price = p.prices[screens];
          return (
            <article key={p.id} className={`nq-plan${p.featured ? ' nq-plan--main' : ''}`}>
              <h3>{p.name}</h3>
              {p.featured ? <p className="nq-plan-tag">Lavest pris per måned</p> : null}
              <p className="nq-plan-price"><strong>{kr(price)}</strong> <span>for {p.name}</span></p>
              <p className="nq-plan-month">Det blir ca. {perMonth(price, p.months)} i måneden</p>
              <ul className="nq-list nq-list--check">{feats(screens).map((f) => <li key={f}>{f}</li>)}</ul>
              <a className={p.featured ? 'nq-cta' : 'nq-cta nq-cta--line'} href={waLink(`${wa.order}${p.name}, ${screens} ${screens === 1 ? 'skjerm' : 'skjermer'}.`)} target="_blank" rel="noopener noreferrer" aria-label={`Kom i gang med ${p.name}`}>Kom i gang</a>
            </article>
          );
        })}
      </div>
    </div>
  );
}
