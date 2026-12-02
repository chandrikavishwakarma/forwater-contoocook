import { memo, useEffect, useRef } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const STATS = [
  { start: 1900, target: 1936, suffix: '', label: 'Serving New Hampshire' },
  { start: 0, target: 7, suffix: ' days', label: 'Emergency pump service' },
  { start: 0, target: 90, suffix: ' Years', label: 'Of Experience Since 1936' },
  { start: 0, target: 3, suffix: '', label: 'Generations of family service' },
];

function StatsBand() {
  const { ref, revealClass, isVisible, revealEnabled } = useRevealOnScroll({
    threshold: 0.15,
    rootMargin: '0px 0px 0px 0px',
  });
  const valueRefs = useRef([]);
  const hasCountedRef = useRef(false);

  useEffect(() => {
    if (!revealEnabled || !isVisible || hasCountedRef.current || typeof window === 'undefined') {
      return undefined;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      hasCountedRef.current = true;
      STATS.forEach((stat, idx) => {
        const el = valueRefs.current[idx];
        if (el) el.textContent = `${stat.target}${stat.suffix}`;
      });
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

      for (let i = 0; i < STATS.length; i++) {
        const el = valueRefs.current[i];
        if (el) {
          const stat = STATS[i];
          const val = Math.round(stat.start + (stat.target - stat.start) * eased);
          el.textContent = `${val}${stat.suffix}`;
        }
      }

      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    for (let i = 0; i < STATS.length; i++) {
      const el = valueRefs.current[i];
      if (el) {
        const stat = STATS[i];
        el.textContent = `${stat.start}${stat.suffix}`;
      }
    }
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
          <strong ref={(el) => { valueRefs.current[idx] = el; }}>
            {stat.target}
            {stat.suffix}
          </strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </section>
  );
}

export default memo(StatsBand);
