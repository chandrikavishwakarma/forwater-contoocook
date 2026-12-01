import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver scroll-reveal hook.
 * Renders content visible during SSR or under prefers-reduced-motion,
 * and triggers a single GPU-friendly reveal transition once on viewport entry.
 */
export function useRevealOnScroll({
  threshold = 0.14,
  rootMargin = '0px 0px -36px 0px',
} = {}) {
  const ref = useRef(null);
  const [revealState, setRevealState] = useState({ enabled: false, visible: true });

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') return undefined;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setRevealState({ enabled: false, visible: true });
      return undefined;
    }

    const rect = node.getBoundingClientRect();
    const alreadyInView = rect.top < window.innerHeight * 0.94;
    if (alreadyInView) {
      setRevealState({ enabled: true, visible: false });
      const frame = window.requestAnimationFrame(() => {
        setRevealState({ enabled: true, visible: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    setRevealState({ enabled: true, visible: false });
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealState({ enabled: true, visible: true });
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const revealClass = [
    revealState.enabled ? 'is-reveal-ready' : '',
    revealState.visible ? 'is-visible' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return { ref, revealClass, isVisible: revealState.visible, revealEnabled: revealState.enabled };
}
