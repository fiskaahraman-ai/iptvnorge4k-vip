import { rich } from '@/lib/rich';

export default function FaqList({ items }) {
  return (
    <div className="nq-faq">
      {items.map((f, i) => (
        <details key={i} className="nq-faq-item">
          <summary className="nq-q">{f.q}</summary>
          <p>{rich(f.a)}</p>
        </details>
      ))}
    </div>
  );
}
