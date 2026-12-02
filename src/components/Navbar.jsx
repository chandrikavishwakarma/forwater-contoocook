import { memo, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { prefetchRoute } from '../routeLoaders';

const KNOW_MORE_ITEMS = [
  { label: 'Our Story', to: '/history' },
  { label: 'Resources', to: '/resources' },
  { label: 'Open Positions', to: '/open-position' },
];

function Navbar({ open, onClose }) {
  const [knowMoreOpen, setKnowMoreOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const { pathname } = useLocation();

  const isKnowMoreRouteActive =
    pathname === '/history' || pathname === '/resources' || pathname === '/open-position';

  useEffect(() => {
    setKnowMoreOpen(false);
  }, [pathname, open]);

  useEffect(() => {
    if (!knowMoreOpen) return undefined;

    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setKnowMoreOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setKnowMoreOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [knowMoreOpen]);

  const isDesktopHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(min-width: 681px)').matches;

  const handleMouseEnter = () => {
    if (isDesktopHover()) {
      setKnowMoreOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (isDesktopHover()) {
      setKnowMoreOpen(false);
    }
  };

  const handleTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setKnowMoreOpen(true);
      window.requestAnimationFrame(() => {
        const firstLink = dropdownRef.current?.querySelector('.nav-dropdown-item');
        firstLink?.focus();
      });
    }
  };

  const handleItemSelect = () => {
    setKnowMoreOpen(false);
    onClose?.();
  };

  const dropdownClasses = [
    'nav-dropdown',
    knowMoreOpen ? 'open' : '',
    isKnowMoreRouteActive ? 'has-active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav className={open ? 'nav open' : 'nav'}>
      <NavLink to="/" onClick={onClose}>
        Home
      </NavLink>

      <NavLink
        to="/services"
        onClick={onClose}
        onMouseEnter={() => prefetchRoute('/services')}
        onFocus={() => prefetchRoute('/services')}
      >
        Services
      </NavLink>

      <NavLink
        to="/contact"
        onClick={onClose}
        onMouseEnter={() => prefetchRoute('/contact')}
        onFocus={() => prefetchRoute('/contact')}
      >
        Contact
      </NavLink>
      <div
        ref={dropdownRef}
        className={dropdownClasses}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          ref={triggerRef}
          type="button"
          className={
            isKnowMoreRouteActive || knowMoreOpen
              ? 'nav-dropdown-trigger active'
              : 'nav-dropdown-trigger'
          }
          aria-expanded={knowMoreOpen}
          aria-haspopup="true"
          aria-controls="know-more-menu"
          onClick={() => setKnowMoreOpen((prev) => !prev)}
          onKeyDown={handleTriggerKeyDown}
        >
          <span>Know More</span>
          <ChevronDown size={13} className="nav-dropdown-chevron" aria-hidden="true" />
        </button>

        <div id="know-more-menu" className="nav-dropdown-panel">
          <div className="nav-dropdown-menu" role="menu" aria-label="Know More">
            {KNOW_MORE_ITEMS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  role="menuitem"
                  className="nav-dropdown-item"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleItemSelect}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  role="menuitem"
                  className="nav-dropdown-item"
                  to={item.to}
                  onClick={handleItemSelect}
                  onMouseEnter={() => prefetchRoute(item.to)}
                  onFocus={() => prefetchRoute(item.to)}
                >
                  <span>{item.label}</span>
                </NavLink>
              )
            )}
          </div>
        </div>
      </div>

      <a className="nav-cta" href="tel:6034286060">
        Call for service <ArrowUpRight size={15} />
      </a>
    </nav>
  );
}

export default memo(Navbar);
