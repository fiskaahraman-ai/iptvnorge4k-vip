'use client';
import { useEffect, useRef } from 'react';

// Plakaten (WebP) er LCP-elementet. Videoen legges til først etter lasting og bare når det er trygt:
// ikke ved redusert bevegelse, Save-Data eller 2G/3G.
export default function HeroMedia() {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const c = navigator.connection || {};
    const slow = c.saveData || /(^|-)2g|3g/.test(c.effectiveType || '');
    if (slow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const attach = () => {
      v.src = '/media/vinterkveld-skibakke.mp4';
      v.play().then(() => v.classList.add('is-playing')).catch(() => {});
    };
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200));
    const go = () => idle(attach, { timeout: 4000 });
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  }, []);
  return <video ref={ref} className="nq-hero-video" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
