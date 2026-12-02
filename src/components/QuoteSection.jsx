import { memo } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

function QuoteSection({ eyebrow, quote, author }) {
  const { ref, revealClass } = useRevealOnScroll({ threshold: 0.05 });

  return (
    <section
      ref={ref}
      className={['quote', 'section-pad', revealClass].filter(Boolean).join(' ')}
    >
      <span className="eyebrow">{eyebrow}</span>
      <blockquote>{quote}</blockquote>
      <span className="quote-by">{author}</span>
    </section>
  );
}

export default memo(QuoteSection);
