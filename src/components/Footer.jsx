import { memo } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company } from '../data/site';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/history' },
  { label: 'Services', to: '/services' },
  { label: 'Water Well Drilling', to: '/services#water-well-drilling' },
  { label: 'Pump Services', to: '/services#pump-service-installation' },
  { label: 'Water Testing & Filtration', to: '/services#water-testing-filtration' },
  { label: 'Hydrofracturing', to: '/services#hydrofracking' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const { ref, revealClass } = useRevealOnScroll({
    threshold: 0.04,
    rootMargin: '0px 0px 0px 0px',
  });

  return (
    <footer ref={ref} className={['footer', revealClass].filter(Boolean).join(' ')}>
      <div className="footer-main">
        <div className="footer-brand">
          <span className="eyebrow">A NAME YOU CAN TRUST</span>
          <h2>
            Good water.
            <br />
            <em>Good people.</em>
          </h2>
          <p className="footer-lead">
            Reliable water solutions, backed by generations of experience and a commitment to
            serving New Hampshire.
          </p>
        </div>

        <div className="footer-contact">
          <span className="eyebrow">CONTACT INFORMATION</span>
          <div className="footer-contact-list">
            <a className="footer-contact-item footer-contact-link" href="tel:6034286060">
              <Phone className="footer-contact-icon" size={15} strokeWidth={1.75} aria-hidden="true" />
              <span className="footer-contact-text">
                <span className="footer-contact-label">Phone</span>
                <span className="footer-contact-value">{company.phone}</span>
              </span>
            </a>

            <a className="footer-contact-item footer-contact-link" href="mailto:info@forwater.com">
              <Mail className="footer-contact-icon" size={15} strokeWidth={1.75} aria-hidden="true" />
              <span className="footer-contact-text">
                <span className="footer-contact-label">Email</span>
                <span className="footer-contact-value">{company.email}</span>
              </span>
            </a>

            <div className="footer-contact-item">
              <MapPin className="footer-contact-icon" size={15} strokeWidth={1.75} aria-hidden="true" />
              <span className="footer-contact-text">
                <span className="footer-contact-label">Address</span>
                <span className="footer-contact-value">
                  524 Weare Road, PO BOX 2036, Henniker, NH 03242
                </span>
              </span>
            </div>
          </div>

          <Link className="footer-request-link" to="/contact">
            <span>REQUEST SERVICE</span>
            <ArrowUpRight className="footer-request-arrow" size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <nav className="footer-nav" aria-label="Footer navigation">
        <ul className="footer-nav-list">
          {FOOTER_LINKS.map((item) => (
            <li key={item.label}>
              <Link className="footer-nav-link" to={item.to}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="footer-bottom">
        <span className="footer-bottom-copy">
          © {CURRENT_YEAR} Contoocook Artesian Well Company
        </span>
        <span className="footer-bottom-address">{company.address}</span>
        <a className="footer-bottom-email" href="mailto:info@forwater.com">
          {company.email}
        </a>
      </div>
    </footer>
  );
}

export default memo(Footer);
