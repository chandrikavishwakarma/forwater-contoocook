export default function PageIntro({ kicker, title, copy }) {
  return (
    <section className="page-intro">
      <span className="eyebrow">{kicker}</span>
      <h1>{title}</h1>
      {copy && <p>{copy}</p>}
    </section>
  );
}
