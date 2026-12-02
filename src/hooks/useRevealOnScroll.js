import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver scroll-reveal hook.
 * Renders content visible immediately during SSR, under prefers-reduced-motion,
 * or when already in the viewport on mount, and triggers a single reveal
 * transition once when below-the-fold sections enter the viewport.
 */
export function useRevealOnScroll({
  threshold = 0.05,
  rootMargin = '0px 0px -20px 0px',
} = {}) {
  const ref = useRef(null);
  const [revealState, setRevealState] = useState({ enabled: false, visible: true });

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') return undefined;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const rect = node.getBoundingClientRect();
    const alreadyInView = rect.top < window.innerHeight * 0.94;
    if (alreadyInView) {
      return undefined;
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
