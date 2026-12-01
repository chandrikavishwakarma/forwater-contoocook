import { NavLink } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const nav = [
  ['Home', '/'],
  ['Our Story', '/history'],
  ['Services', '/services'],
  ['Resources', '/resources'],
  ['Contact', '/contact'],
];

export default function Navbar({ open, onClose }) {
  return (
    <nav className={open ? 'nav open' : 'nav'}>
      {nav.map(([title, path]) => (
        <NavLink key={path} to={path} onClick={onClose}>
          {title}
        </NavLink>
      ))}
      <a className="nav-cta" href="tel:6034286060">
        Call for service <ArrowUpRight size={15} />
      </a>
    </nav>
  );
}
