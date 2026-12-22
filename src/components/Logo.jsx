import Link from '@/components/Link';

export default function Logo() {
  return (
    <Link href="/" className="nq-logo" aria-label="IPTV Norge 4K, til forsiden">
      <svg className="nq-logo-mark" viewBox="0 0 48 48" width="34" height="34" aria-hidden="true" focusable="false">
        <rect width="48" height="48" rx="10" fill="#D7263D" />
        <path d="M9 34V14h5l9 13V14h5v20h-5L14 21v13z" fill="#fff" />
        <rect x="31" y="14" width="8" height="20" rx="1" fill="#0B1020" />
        <path d="M33 19h4M33 24h4M33 29h4" stroke="#A9C7E8" strokeWidth="2" />
      </svg>
      <span className="nq-logo-word">IPTV Norge <b>4K</b></span>
    </Link>
  );
}
