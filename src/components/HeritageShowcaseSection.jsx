import { memo } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import ResponsiveImage from './ResponsiveImage';

const BENEFITS = [
  {
    num: '01',
    title: 'More Water, No Extra Cost',
    description: 'Our larger-sized wells provide more water at no additional cost.',
  },
  {
    num: '02',
    title: 'Professional Team',
    description: 'Skilled staff keep you informed throughout the process.',
  },
  {
    num: '03',
    title: '7-Day Pump Service',
    description: "We're available seven days a week when your pump needs service.",
  },
  {
    num: '04',
    title: 'Water Quality Protection',
    description: 'We take measures during construction to help prevent contamination.',
  },
  {
    num: '05',
    title: 'Three Generations of Experience',
    description:
      'Three generations of Patenaudes have proudly run our family business, and we genuinely care about our customers.',
  },
];

function HeritageShowcaseSection() {
  const { ref, revealClass } = useRevealOnScroll({ threshold: 0.04 });

  return (
    <section
      ref={ref}
      className={['heritage-intro', 'section-pad', revealClass].filter(Boolean).join(' ')}
      aria-labelledby="heritage-intro-heading"
    >
      <div className="heritage-intro-grid">
        <div className="heritage-intro-media">
          <ResponsiveImage
            src="/handpump2.jpg"
            alt="Historic cast-iron hand pump mounted on a weathered timber well cover surrounded by greenery"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="heritage-intro-content">
          <span className="eyebrow">WHY CHOOSE US</span>
          <h2 id="heritage-intro-heading" className="heritage-intro-title">
            Why Homeowners Choose Contoocook
          </h2>

          <ol className="heritage-benefits-list">
            {BENEFITS.map((item, idx) => (
              <li
                key={item.num}
                className="heritage-benefit-item"
                style={{ '--stagger': idx }}
              >
                <span className="heritage-benefit-num" aria-hidden="true">
                  {item.num}
                </span>
                <div className="heritage-benefit-body">
                  <h3 className="heritage-benefit-title">{item.title}</h3>
                  <p className="heritage-benefit-desc">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default memo(HeritageShowcaseSection);
