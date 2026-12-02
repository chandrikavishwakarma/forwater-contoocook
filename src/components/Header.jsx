import { useCallback, useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company } from '../data/site';
import Navbar from './Navbar';
import ResponsiveImage from './ResponsiveImage';

const SCROLL_THRESHOLD = 16;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const nextScrolled = window.scrollY > SCROLL_THRESHOLD;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const headerClass = ['header', scrolled ? 'scrolled' : '', open ? 'menu-open' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div className="topline">
        <span>Serving New Hampshire with integrity since 1936</span>
        <a href={`tel:${company.phone}`}>
          <Phone size={13} /> {company.phone}
        </a>
      </div>

      <header className={headerClass}>
        <Link to="/" className="brand" onClick={handleClose}>
          <ResponsiveImage
            src="/Gemini_Generated_Image_1t2ui01t2ui01t2u.png"
            alt="Contoocook Artesian Well Company"
            className="brand-logo"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
          />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <Navbar open={open} onClose={handleClose} />
      </header>
    </>
  );
}
