import { useEffect, useRef, useState } from 'react';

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

export default function HeritageShowcaseSection() {
  const sectionRef = useRef(null);
  const [revealState, setRevealState] = useState({ enabled: false, visible: true });

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof window === 'undefined') return undefined;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setRevealState({ enabled: false, visible: true });
      return undefined;
    }

    const rect = node.getBoundingClientRect();
    const alreadyInView = rect.top < window.innerHeight * 0.92;
    if (alreadyInView) {
      setRevealState({ enabled: true, visible: false });
      const frame = requestAnimationFrame(() => {
        setRevealState({ enabled: true, visible: true });
      });
      return () => cancelAnimationFrame(frame);
    }

    setRevealState({ enabled: true, visible: false });
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealState({ enabled: true, visible: true });
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const revealClasses = [
    'heritage-intro',
    'section-pad',
    revealState.enabled ? 'is-reveal-ready' : '',
    revealState.visible ? 'is-visible' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      ref={sectionRef}
      className={revealClasses}
      aria-labelledby="heritage-intro-heading"
    >
      <div className="heritage-intro-grid">
        <div className="heritage-intro-media">
          <img
            src="/handpump2.jpg"
            alt="Historic cast-iron hand pump mounted on a weathered timber well cover surrounded by greenery"
            loading="lazy"
          />
        </div>

        <div className="heritage-intro-content">
          <span className="eyebrow">WHY CHOOSE US</span>
          <h2 id="heritage-intro-heading" className="heritage-intro-title">
            Why Homeowners Choose Contoocook
          </h2>

          <ol className="heritage-benefits-list">
            {BENEFITS.map((item) => (
              <li key={item.num} className="heritage-benefit-item">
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
