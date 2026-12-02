import { memo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { testimonials } from '../data/site';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, revealClass } = useRevealOnScroll({ threshold: 0.05 });
  const total = testimonials.length;
  const current = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      ref={ref}
      className={['testimonials', 'section-pad', revealClass].filter(Boolean).join(' ')}
      aria-labelledby="testimonials-heading"
      onKeyDown={handleKeyDown}
    >
      <div className="testimonials-header">
        <span className="eyebrow">CUSTOMER TESTIMONIALS</span>
        <h2 id="testimonials-heading" className="testimonials-title">
          Trusted by the Families We Serve.
        </h2>
        <p className="testimonials-intro">
          Hear directly from customers who have experienced the service, workmanship and dedication
          of the Contoocook Artesian Well Company team.
        </p>
      </div>

      <div className="testimonial-stage" aria-live="polite">
        <span className="testimonial-mark" aria-hidden="true">
          “
        </span>
        <figure className="testimonial-slide" key={current.id}>
          <blockquote className="testimonial-quote">“{current.quote}”</blockquote>
          <figcaption className="testimonial-author">
            <span aria-hidden="true">—</span> {current.author}
          </figcaption>
        </figure>
      </div>

      <div className="testimonial-controls" role="region" aria-label="Testimonial navigation">
        <button
          type="button"
          className="testimonial-nav-btn"
          onClick={handlePrev}
          aria-label="Previous testimonial"
        >
          <ArrowLeft size={16} />
        </button>

        <div className="testimonial-indicators" role="tablist" aria-label="Select testimonial">
          {testimonials.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Testimonial ${index + 1} of ${total}: ${item.author}`}
                className={isActive ? 'testimonial-indicator active' : 'testimonial-indicator'}
                onClick={() => setActiveIndex(index)}
              >
                {item.id}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="testimonial-nav-btn"
          onClick={handleNext}
          aria-label="Next testimonial"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}

export default memo(TestimonialsSection);
