export default function QuoteSection({ eyebrow, quote, author }) {
  return (
    <section className="quote section-pad">
      <span className="eyebrow">{eyebrow}</span>
      <blockquote>{quote}</blockquote>
      <span className="quote-by">{author}</span>
    </section>
  );
}
