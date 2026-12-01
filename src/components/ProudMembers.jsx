import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const memberIcons = [
  {
    src: '/service-icon-well-drilling-4477a2_8dfbe63f5dff40fab7d4fafc1feb4d61.png',
    alt: 'Well drilling industry member emblem',
  },
  {
    src: '/service-icon-water-filtration-4477a2_4dc4e117db854e538f9ca93255e226bc.png',
    alt: 'Water filtration industry member emblem',
  },
  {
    src: '/service-icon-pump-systems-4477a2_9682bab8939643e9bc02648c02c429c9.png',
    alt: 'Pump systems industry member emblem',
  },
  {
    src: '/service-icon-hydrofracturing-4477a2_0102df9ddcf34c55bccd833b66234814.png',
    alt: 'Hydrofracturing industry member emblem',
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
              <img src={icon.src} alt={icon.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
