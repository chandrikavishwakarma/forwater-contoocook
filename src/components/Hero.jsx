import { memo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Button from './Button';
import HeritageBadge from './HeritageBadge';
import ResponsiveImage from './ResponsiveImage';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow light">Family-owned service · New Hampshire</span>
        <h1>
          <span className="hero-line">Water is essential.</span>
          <span className="hero-line hero-line-2">
            <em className="hero-highlight">Trust is everything.</em>
          </span>
        </h1>
        <p>
          Dependable well drilling, pump service and water treatment — serving southern and
          central New Hampshire since 1936.
        </p>
        <div className="hero-actions">
          <Button to="/services" variant="primary">
            Explore our services <ArrowUpRight size={16} />
          </Button>
          <a className="text-link light" href="tel:6034286060">
            No water? Call 603-428-6060
          </a>
        </div>
      </div>

      <figure className="hero-frame">
        <HeritageBadge />
        <div className="hero-frame-media">
          <ResponsiveImage
            className="hero-frame-img"
            src="/Gemini_Generated_Image_nm8gh5nm8gh5nm8g.png"
            alt="Four members of the Contoocook Artesian Well Company crew standing beside their service truck in Henniker, New Hampshire"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
          />
        </div>
        <figcaption className="hero-frame-caption">
          <span>OUR HENNIKER CREW</span>
          <span>
            EST. 1936{' '}
            <span className="hero-frame-dot" aria-hidden="true">
              •
            </span>{' '}
            NEW HAMPSHIRE
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

export default memo(Hero);
