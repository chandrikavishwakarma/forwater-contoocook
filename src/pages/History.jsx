import { ArrowUpRight } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import QuoteSection from '../components/QuoteSection';
import CtaStrip from '../components/CtaStrip';
import ResponsiveImage from '../components/ResponsiveImage';

const SERVICE_PILLARS = [
  {
    num: '01',
    title: 'Seven-Day Service',
    text: 'Quality, old-fashioned service homeowners can count on seven days a week.',
  },
  {
    num: '02',
    title: 'NH Water Well License #1',
    text: 'Holders of the very first New Hampshire Water Well License.',
  },
  {
    num: '03',
    title: 'Quality & Fair Pricing',
    text: 'A quality job and a fair price on every project we undertake.',
  },
  {
    num: '04',
    title: 'Family Name on the Line',
    text: 'A Patenaude family business standing behind our work on every job we do.',
  },
];

function HistoryBand({ className = '', ariaLabelledby, children }) {
  const { ref, revealClass } = useRevealOnScroll({ threshold: 0.04 });
  return (
    <section
      ref={ref}
      className={[className, revealClass].filter(Boolean).join(' ')}
      aria-labelledby={ariaLabelledby}
    >
      {children}
    </section>
  );
}

export default function History() {
  return (
    <>
      {/* Section 1: Editorial History Hero */}
      <section className="history-hero" aria-labelledby="history-hero-heading">
        <div className="history-hero-copy">
          <span className="eyebrow">Our History · Since 1936</span>
          <h1 id="history-hero-heading">Our History</h1>
          <p className="history-hero-tagline">
            Built on generations of experience.
            <br />
            <em>Trusted for generations of service.</em>
          </p>
          <p className="history-hero-desc">
            From its founding in Hopkinton in 1936 to more than 50 years under Wayne Patenaude
            and today&apos;s leadership by his son Rick Patenaude, Contoocook Artesian Well
            Company has remained a family name homeowners can count on.
          </p>
        </div>

        <figure className="history-hero-media">
          <div className="history-archival-img-wrap">
            <ResponsiveImage
              src="/images/history-vintage-chevy-rig.jpg"
              alt="Early Contoocook Artesian Well Company drilling truck and crew in Hopkinton, New Hampshire"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
          <figcaption className="history-caption">
            <span>Contoocook Artesian Well Company</span>
            <span>Hopkinton, N.H.</span>
          </figcaption>
        </figure>
      </section>

      {/* Section 2: Founded in 1936 */}
      <HistoryBand
        className="history-founded section-pad"
        ariaLabelledby="history-founded-heading"
      >
        <div className="history-split">
          <figure className="history-archival-frame">
            <div className="history-archival-img-wrap">
              <ResponsiveImage
                src="/images/history-first-job.jpg"
                alt="One of the first well drilling jobs: Contoocook Artesian Well Co., Hopkinton, New Hampshire"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="history-caption">
              <span>One of the first well drilling jobs</span>
              <span>Hopkinton, NH</span>
            </figcaption>
          </figure>

          <div className="history-copy">
            <span className="history-year-mark" aria-hidden="true">
              1936
            </span>
            <span className="eyebrow">Company Origins · 1936</span>
            <h2 id="history-founded-heading">
              Founded in 1936.
              <br />
              <em>Carried forward for over 50 years.</em>
            </h2>
            <p>
              Wayne Patenaude of Hopkinton, NH, purchased Contoocook Artesian Well Company from
              its original owner, who founded the business in 1936.
            </p>
            <p>
              Wayne owned the business for more than 50 years, taking up the tradition of giving
              customers quality, old-fashioned service they could count on seven days a week.
            </p>
          </div>
        </div>
      </HistoryBand>

      {/* Section 3: The Patenaude Family Legacy */}
      <HistoryBand
        className="history-legacy section-pad"
        ariaLabelledby="history-legacy-heading"
      >
        <div className="history-legacy-grid">
          <div className="history-copy">
            <span className="eyebrow">The Patenaude Family Legacy</span>
            <h2 id="history-legacy-heading">
              Always open when
              <br />
              <em>families need water.</em>
            </h2>
            <p>
              Wayne&apos;s son Rick Patenaude runs the company today. Rick recalls growing up at
              the family farm, when the phone would ring late at nights and on holidays from
              frantic families who were out of water or had a houseful of company. Wayne took the
              call and sent the service truck out right away.
            </p>

            <blockquote className="history-pullquote">
              <p>
                &ldquo;Our business was always open, and that&apos;s how people came to know they
                could count on us to get them water.&rdquo;
              </p>
              <cite>— Rick Patenaude, Vice President</cite>
            </blockquote>
          </div>

          <div className="history-portraits">
            <figure className="history-portrait-card">
              <div className="history-portrait-img-wrap">
                <ResponsiveImage
                  src="/contoocook-owner.png"
                  alt="Wayne Patenaude, Owner, Contoocook Artesian Well Co."
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="history-caption">
                <span>Wayne Patenaude</span>
                <span>Owner</span>
              </figcaption>
            </figure>

            <figure className="history-portrait-card offset">
              <div className="history-portrait-img-wrap">
                <ResponsiveImage
                  src="/contoocook-vice.png"
                  alt="Rick Patenaude, Vice President, and his dog Chase, Contoocook Artesian Well Co."
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="history-caption">
                <span>Rick Patenaude &amp; Chase</span>
                <span>Vice President</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </HistoryBand>

      {/* Section 4: A Tradition of Service */}
      <HistoryBand
        className="history-tradition section-pad"
        ariaLabelledby="history-tradition-heading"
      >
        <div className="history-tradition-grid">
          <div className="history-copy">
            <span className="eyebrow">A Tradition of Service</span>
            <h2 id="history-tradition-heading">
              The same promise
              <br />
              <em>on every job we do.</em>
            </h2>
            <p>
              It&apos;s the same story today: 7 day service, a quality job, a fair price, and a
              name you can trust. We hold the very first New Hampshire Water Well License. We are
              a Patenaude family business and our name is on the line with every job we do.
            </p>

            <ol className="history-pillars-list">
              {SERVICE_PILLARS.map((item, idx) => (
                <li
                  key={item.num}
                  className="history-pillar-item"
                  style={{ '--stagger': idx }}
                >
                  <span className="history-pillar-num" aria-hidden="true">
                    {item.num}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <figure className="history-truck-frame">
            <div className="history-archival-img-wrap">
              <ResponsiveImage
                src="/images/history-original-truck.jpg"
                alt="One of the original well drilling trucks: Contoocook Artesian Well Co."
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="history-caption">
              <span>One of the original well drilling trucks</span>
              <span>Hopkinton, NH</span>
            </figcaption>
          </figure>
        </div>
      </HistoryBand>

      {/* Section 5: Water Wells and Ski Runs — 1963 */}
      <HistoryBand
        className="history-pats-peak section-pad"
        ariaLabelledby="history-pats-peak-heading"
      >
        <div className="history-pats-grid">
          <div className="history-pats-copy">
            <span className="history-year-mark light" aria-hidden="true">
              1963
            </span>
            <span className="eyebrow light">Water Wells and Ski Runs · 1963</span>
            <h2 id="history-pats-peak-heading">
              Building Pats Peak
              <br />
              <em>in Henniker, NH.</em>
            </h2>
            <p>
              In 1963, Wayne Patenaude began building Pats Peak Ski Area in Henniker, NH, with his
              brothers. By staying focused on pleasing the customer and making great snow, Pats
              Peak has become the #1 ski area within two hours&apos; drive of Boston.
            </p>
            <p>
              Choose us for your water business, and we&apos;ll be sure to send you a pair of free
              ski passes to Pats Peak at Christmas to thank you.
            </p>
            <a
              className="under-link light"
              href="https://www.patspeak.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Pats Peak <ArrowUpRight size={16} />
            </a>
          </div>

          <aside className="history-pats-card">
            <span className="eyebrow">Sister Company · Henniker, NH</span>
            <div className="history-pats-logo-wrap">
              <ResponsiveImage
                src="/images/history-pats-peak-logo.png"
                alt="Sister Company: Pats Peak Ski Area, Henniker, NH"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="history-pats-note">
              Established in 1963 by Wayne Patenaude and his brothers — sharing the same commitment
              to customer care and New Hampshire craftsmanship.
            </p>
          </aside>
        </div>
      </HistoryBand>

      {/* Section 6: Come Ski With Us — Drill with Us, Ski With Us */}
      <HistoryBand
        className="history-ski-program section-pad"
        ariaLabelledby="history-program-heading"
      >
        <div className="history-program-header">
          <span className="eyebrow">Come Ski With Us</span>
          <h2 id="history-program-heading">
            &ldquo;Drill with Us, <em>Ski With Us.&rdquo;</em>
          </h2>
          <p>
            We enjoy relationships with some of New Hampshire&apos;s finest building contractors
            and realtors. When we are rewarded with their business, we thank them in an exclusive
            program called &ldquo;Drill with Us, Ski With Us.&rdquo;
          </p>
        </div>

        <div className="history-program-cards">
          <article className="history-program-card" style={{ '--stagger': 0 }}>
            <span className="service-no">01 / BUILDING INDUSTRY</span>
            <h3>Contractors &amp; Realtors</h3>
            <p>
              Our valued customers from the building industry are rewarded with free skiing all
              season long at Pats Peak.
            </p>
          </article>

          <article className="history-program-card" style={{ '--stagger': 1 }}>
            <span className="service-no">02 / HOMEOWNERS</span>
            <h3>Christmas Ski Passes</h3>
            <p>
              Choose Contoocook Artesian Well Company for your water business, and we&apos;ll send
              you a pair of free ski passes to Pats Peak at Christmas to thank you.
            </p>
          </article>
        </div>
      </HistoryBand>

      {/* Section 7: Original Customer Testimonial */}
      <QuoteSection
        eyebrow="Customer Testimonial"
        quote="“I have continued to be impressed by the honesty, efficiency, and professionalism of your firm...helpful, friendly, respectful of my concerns, and informative...a fine example of teamwork and a good display of the pride they must take in their work and their company.”"
        author="J. DelBalso, Mont Vernon, NH"
      />

      {/* Section 8: Closing Heritage CTA */}
      <CtaStrip
        eyebrow="A Patenaude Family Business · Since 1936"
        title={
          <>
            Trusted for generations.
            <br />
            <em>Here when you need us.</em>
          </>
        }
        to="/contact"
        ctaContent={
          <>
            Contact our team <ArrowUpRight size={16} />
          </>
        }
      />
    </>
  );
}
