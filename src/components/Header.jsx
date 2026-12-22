'use client';
import { useState, useEffect } from 'react';
import Link from '@/components/Link';
import Logo from '@/components/Logo';
import { nav, waLink, wa } from '@/config/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);
  const close = () => setOpen(false);
  return (
    <>
      <div className="nq-bar">
        <p>
          Gratis prøve før du betaler. <a href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer">Be om den på WhatsApp</a>
        </p>
      </div>
      <header className="nq-head">
        <div className="nq-wrap nq-head-row">
          <Logo />
          <nav className="nq-nav" aria-label="Hovedmeny">
            {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </nav>
          <a className="nq-cta nq-cta--sm nq-head-cta" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer">Prøv gratis først</a>
          <button type="button" className="nq-burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Lukk menyen' : 'Åpne menyen'} onClick={() => setOpen((o) => !o)}>
            <span aria-hidden="true" />
          </button>
        </div>
        <div id="mobile-menu" className={`nq-drawer${open ? ' is-open' : ''}`} hidden={!open}>
          <nav aria-label="Mobilmeny">
            {[...nav.main, ...nav.more].map((l) => <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>)}
            <a className="nq-cta" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer" onClick={close}>Prøv gratis først</a>
          </nav>
        </div>
      </header>
    </>
  );
}
