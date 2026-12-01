import { ArrowUpRight } from 'lucide-react';
import { photos } from '../data/site';
import PageIntro from '../components/PageIntro';
import QuoteSection from '../components/QuoteSection';

export default function History() {
  return (
    <>
      <PageIntro
        kicker="Our story · Since 1936"
        title={
          <>
            A family name.
            <br />
            <em>A promise kept.</em>
          </>
        }
        copy="For generations, Contoocook Artesian Well Company has believed that good work and a good name go hand in hand."
      />

      <section className="history-feature section-pad">
        <div className="history-copy">
          <span className="eyebrow">The Patenaude family</span>
          <h2>
            Built on showing up
            <br />
            <em>when it matters.</em>
          </h2>
          <p>
            Wayne Patenaude purchased Contoocook Artesian Well Company from its original founder,
            who established the business in 1936. For more than 50 years, Wayne carried forward a
            tradition of quality, old-fashioned service customers could count on seven days a week.
          </p>
          <p>
            Today, Wayne's son Rick Patenaude runs the company. The commitment remains the same: a
            quality job, a fair price and a name you can trust.
          </p>
        </div>
        <div className="history-images">
          <img src={photos.owner} alt="Wayne Patenaude, owner" />
          <img src={photos.rick} alt="Rick Patenaude, vice president" />
        </div>
      </section>

      <QuoteSection
        eyebrow="The way we see it"
        quote="“Our business was always open, and that’s how people came to know they could count on us to get them water.”"
        author="Rick Patenaude"
      />

      <section className="section-pad heritage-note">
        <span className="eyebrow">A little local history</span>
        <h2>
          Water wells &amp; <em>ski runs.</em>
        </h2>
        <p>
          In 1963, Wayne Patenaude and his brothers began building Pats Peak Ski Area in Henniker.
          The family’s roots in the community run deep, and relationships with local builders and
          realtors remain an important part of the story.
        </p>
        <a
          className="under-link"
          href="https://www.patspeak.com/"
          target="_blank"
          rel="noreferrer"
        >
          Discover Pats Peak <ArrowUpRight size={16} />
        </a>
      </section>
    </>
  );
}
