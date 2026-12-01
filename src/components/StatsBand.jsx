import { useEffect, useRef, useState } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const STATS = [
  { start: 1900, target: 1936, suffix: '', label: 'Serving New Hampshire' },
  { start: 0, target: 7, suffix: ' days', label: 'Emergency pump service' },
  { start: 0, target: 90, suffix: ' Years', label: 'Of Experience Since 1936' },
  { start: 0, target: 3, suffix: '', label: 'Generations of family service' },
];

export default function StatsBand() {
  const { ref, revealClass, isVisible, revealEnabled } = useRevealOnScroll({
    threshold: 0.25,
    rootMargin: '0px 0px -24px 0px',
  });
  const [counts, setCounts] = useState(() => STATS.map((s) => s.target));
  const hasCountedRef = useRef(false);

  useEffect(() => {
    if (!revealEnabled || !isVisible || hasCountedRef.current || typeof window === 'undefined') {
      return undefined;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      hasCountedRef.current = true;
      setCounts(STATS.map((s) => s.target));
      return undefined;
    }

    hasCountedRef.current = true;
    const duration = 1050;
    let startTime = null;
    let rafId = 0;

    const tick = (now) => {
      if (startTime === null) startTime = now;
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);

      setCounts(
        STATS.map((s) => Math.round(s.start + (s.target - s.start) * eased))
      );

      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    setCounts(STATS.map((s) => s.start));
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [revealEnabled, isVisible]);

  return (
    <section
      ref={ref}
      className={['stats', revealClass].filter(Boolean).join(' ')}
    >
      {STATS.map((stat, idx) => (
        <div key={stat.label} style={{ '--stagger': idx }}>
          <strong>
            {counts[idx]}
            {stat.suffix}
          </strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </section>
  );
}
