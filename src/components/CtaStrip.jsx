import { memo } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import Button from './Button';

function CtaStrip({ eyebrow, title, href, to, ctaContent }) {
  const { ref, revealClass } = useRevealOnScroll({ threshold: 0.05 });

  return (
    <section
      ref={ref}
      className={['cta-strip', revealClass].filter(Boolean).join(' ')}
    >
      <div>
        <span className="eyebrow light">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <Button to={to} href={href} variant="primary">
        {ctaContent}
      </Button>
    </section>
  );
}

export default memo(CtaStrip);
