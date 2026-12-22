import { waLink, wa } from '@/config/site';

export default function WhatsAppFloat() {
  return (
    <a className="nq-float" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer" aria-label="Spør oss på WhatsApp">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 3h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-5 4V4a1 1 0 0 1 1-1z"/></svg>
      <span>Spør oss</span>
    </a>
  );
}
