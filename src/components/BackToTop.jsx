import { memo, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const VISIBILITY_SCROLL_THRESHOLD = 360;

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = 0;

    const updateVisibility = () => {
      rafId = 0;
      const shouldShow = window.scrollY > VISIBILITY_SCROLL_THRESHOLD;
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleClick = () => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      className={['back-to-top', visible ? 'is-visible' : ''].filter(Boolean).join(' ')}
      onClick={handleClick}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      title="Back to top"
    >
      <ArrowUp className="back-to-top-icon" size={18} strokeWidth={1.85} aria-hidden="true" />
    </button>
  );
}

export default memo(BackToTop);
