import Link from '@/components/Link';
import Logo from '@/components/Logo';
import { nav, site } from '@/config/site';

const col = (title, links) => (
  <div className="nq-fcol">
    <h2>{title}</h2>
    <ul>{links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="nq-foot">
      <div className="nq-wrap nq-foot-grid">
        <div className="nq-fbrand">
          <Logo />
          <p>IPTV-abonnement for norske husstander. Kanalene, sporten og filmene ligger i én kanalliste, og du prøver den gratis før du betaler.</p>
        </div>
        {col('Abonnement', [
          { href: '/pricing/', label: 'Priser' },
          { href: '/iptv-abonnement-norge/', label: 'Slik fungerer abonnementet' },
          { href: '/free-trial/', label: 'Gratis prøve' },
          { href: '/faq/', label: 'Spørsmål og svar' },
        ])}
        {col('Sport og kanaler', [
          { href: '/sport-pa-tv/', label: 'Sport på TV' },
          { href: '/sport-pa-tv/eliteserien/', label: 'Eliteserien' },
          { href: '/sport-pa-tv/premier-league/', label: 'Premier League' },
          { href: '/channels/', label: 'Kanalliste' },
        ])}
        {col('Hjelp', [
          { href: '/setup/', label: 'Installasjonsguide' },
          { href: '/blog/', label: 'Guider og artikler' },
          { href: '/about/', label: 'Om oss' },
          { href: '/contact/', label: 'Kontakt' },
        ])}
        {col('Juridisk', nav.policies)}
      </div>
      <div className="nq-wrap nq-foot-end">
        <p>© 2026 {site.name}. Kanal- og merkenavn tilhører sine eiere og brukes bare for å si hva som finnes i kanallisten.</p>
      </div>
    </footer>
  );
}
