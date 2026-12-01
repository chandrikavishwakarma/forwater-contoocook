import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import Button from './Button';

export default function CtaStrip({ eyebrow, title, href, ctaContent }) {
  const { ref, revealClass } = useRevealOnScroll({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className={['cta-strip', revealClass].filter(Boolean).join(' ')}
    >
      <div>
        <span className="eyebrow light">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <Button href={href} variant="primary">
        {ctaContent}
      </Button>
    </section>
  );
}
