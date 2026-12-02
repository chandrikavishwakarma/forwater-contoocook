import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const memberIcons = [
  {
    src: '/service-icon-well-drilling-4477a2_8dfbe63f5dff40fab7d4fafc1feb4d61.png',
    alt: 'Well drilling industry member emblem',
    href: 'https://www.buildersclub.com/',
    label: 'Visit Builders Club website (opens in a new tab)',
  },
  {
    src: '/service-icon-water-filtration-4477a2_4dc4e117db854e538f9ca93255e226bc.png',
    alt: 'Water filtration industry member emblem',
    href: 'https://www.igshpa.okstate.edu/',
    label: 'Visit IGSHPA website (opens in a new tab)',
  },
  {
    src: '/service-icon-pump-systems-4477a2_9682bab8939643e9bc02648c02c429c9.png',
    alt: 'Pump systems industry member emblem',
    href: 'http://www.nhwaterwell.com/',
    label: 'Visit NH Water Well website (opens in a new tab)',
  },
  {
    src: '/service-icon-hydrofracturing-4477a2_0102df9ddcf34c55bccd833b66234814.png',
    alt: 'Hydrofracturing industry member emblem',
    href: 'https://www.ngwa.org/',
    label: 'Visit NGWA website (opens in a new tab)',
  },
];

export default function ProudMembers() {
  const { ref, revealClass } = useRevealOnScroll({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className={['proud-members', revealClass].filter(Boolean).join(' ')}
      aria-labelledby="proud-members-heading"
    >
      <div className="proud-members-row">
        <h2 id="proud-members-heading" className="proud-members-title">
          Proud Members
        </h2>
        <div className="proud-members-grid">
          {memberIcons.map((icon, idx) => (
            <div
              className="proud-member-item"
              key={icon.src}
              style={{ '--stagger': idx }}
            >
              <a
                className="proud-member-link"
                href={icon.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={icon.label}
              >
                <img
                  src={icon.src}
                  alt={icon.alt}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
