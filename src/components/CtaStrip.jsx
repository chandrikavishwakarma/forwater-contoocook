import Button from './Button';

export default function CtaStrip({ eyebrow, title, href, ctaContent }) {
  return (
    <section className="cta-strip">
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
