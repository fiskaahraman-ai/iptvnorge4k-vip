const names = ['NRK1', 'NRK2', 'NRK3', 'TV 2 Direkte', 'TV 2 Sport', 'V Sport', 'Eurosport Norge', 'TV3', 'Discovery'];
// Kanalnavn i et rolig bånd (tekst, ikke logoer). Står stille ved redusert bevegelse.
export default function Ticker() {
  return (
    <div className="nq-ticker">
      <div className="nq-ticker-track">
        <ul aria-label="Noen av kanalene i listen">{names.map((n) => <li key={n}>{n}</li>)}</ul>
        <ul aria-hidden="true">{names.map((n) => <li key={n}>{n}</li>)}</ul>
      </div>
    </div>
  );
}
