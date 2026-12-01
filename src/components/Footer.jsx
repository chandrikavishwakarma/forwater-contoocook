import { ArrowUpRight } from 'lucide-react';
import { company } from '../data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <span className="eyebrow">A name you can trust</span>
          <h2>
            Good water.
            <br />
            <em>Good people.</em>
          </h2>
        </div>
        <a className="footer-call" href="tel:6034286060">
          {company.phone}
          <ArrowUpRight />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Contoocook Artesian Well Company</span>
        <span>{company.address}</span>
        <a href="mailto:info@forwater.com">{company.email}</a>
      </div>
    </footer>
  );
}
