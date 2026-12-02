import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Resets window scroll to the top on internal route navigations while
 * preserving hash-link scrolling and native browser Back/Forward restoration.
 */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    if (navigationType === 'POP' || hash) return;

    const root = document.documentElement;
    const prevScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prevScrollBehavior;
  }, [pathname, hash, key, navigationType]);

  return null;
}
