import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { serviceGallery } from '../data/site';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const categories = [
  'All Services',
  'Water Well Drilling',
  'Pump Service & Installation',
  'Water Testing & Filtration',
  'Hydrofracking',
];

export default function ServiceGallery() {
  const [activeCategory, setActiveCategory] = useState('All Services');
  const { ref, revealClass } = useRevealOnScroll({ threshold: 0.1 });

  const visibleServices =
    activeCategory === 'All Services'
      ? serviceGallery
      : serviceGallery.filter((item) => item.category === activeCategory);

  return (
    <section
      ref={ref}
      className={['service-gallery', 'section-pad', revealClass].filter(Boolean).join(' ')}
      aria-labelledby="service-gallery-heading"
    >
      <div className="gallery-header">
        <div>
          <span className="eyebrow">OUR SERVICES</span>
          <h2 id="service-gallery-heading" className="gallery-title">
            Complete Water Solutions.
            <br />
            <em>Built on Generations of Experience.</em>
          </h2>
        </div>
        <p className="gallery-intro">
          From drilling new artesian wells to maintaining dependable water systems, our experienced
          team provides the services homeowners need to keep their water flowing.
        </p>
      </div>

      <div className="gallery-tabs" role="tablist" aria-label="Filter services by category">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={isActive ? 'gallery-tab active' : 'gallery-tab'}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className={visibleServices.length === 1 ? 'gallery-grid single' : 'gallery-grid'}>
        {visibleServices.map((item, idx) => (
          <Link
            key={item.slug}
            to={`/services#${item.slug}`}
            className="gallery-card"
            style={{ '--stagger': idx }}
          >
            <div className="gallery-card-media">
              <img src={item.image} alt={item.alt} loading="lazy" />
              <span className="gallery-card-no">{item.n}</span>
            </div>
            <div className="gallery-card-body">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="gallery-card-link">
                Explore Service <ArrowUpRight size={15} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
