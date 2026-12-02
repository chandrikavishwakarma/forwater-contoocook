import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import Button from '../components/Button';
import CtaStrip from '../components/CtaStrip';
import ServiceAreaMap from '../components/ServiceAreaMap';
import ResponsiveImage from '../components/ResponsiveImage';

const SERVICE_NAV = [
  {
    num: '01',
    id: 'water-well-drilling',
    title: 'Well Drilling',
    summary: 'Larger-sized artesian wells & NH License #1 since 1936.',
  },
  {
    num: '02',
    id: 'pump-service-installation',
    title: 'Pump Services',
    summary: 'Submersible pump systems, tank assemblies & 7-day emergency response.',
  },
  {
    num: '03',
    id: 'water-testing-filtration',
    title: 'Water Testing & Filtration',
    summary: 'On-site and NH certified lab testing with custom treatment systems.',
  },
  {
    num: '04',
    id: 'hydrofracking',
    title: 'Hydrofracking',
    summary: 'Well development improving water production 99% of the time.',
  },
];

const WELL_DRILLING_BENEFITS = [
  'Our larger-sized well gives you more water at no extra cost.',
  'Our professional, skilled staff keeps you informed every step of the way.',
  "You'll never go without water. Call us 7 days a week when your pump needs service.",
  'We take every measure during construction to prevent contamination from entering your water supply.',
  'Generations of Patenaudes have run our business with pride.',
];

const PUMP_BENEFITS = [
  'Contoocook Well has been installing pumps for more than 55 years.',
  'Our reputation for doing a good job is well established in Southern New Hampshire.',
  'Our family name is on every pump installation.',
  'Our service techs are available 7 days a week — someone is always on call to come to your home.',
  "Pumps and components are in stock at our shop in Henniker so customers don't have to wait.",
  "You'll find a real person on the line when you need service — no leaving messages or waiting.",
];

const WATER_PROBLEMS = [
  'Bad taste or odor',
  'Stains in sinks, toilets, fixtures & clothes',
  'Arsenic & radon concerns',
  'Extremely high acidity & iron',
  'Corrosive mineral buildup',
  'Low water pressure',
];

function ServiceSectionBand({ id, className = '', ariaLabelledby, children }) {
  const { ref, revealClass } = useRevealOnScroll({ threshold: 0.04 });
  return (
    <section
      id={id}
      ref={ref}
      className={[className, revealClass].filter(Boolean).join(' ')}
      aria-labelledby={ariaLabelledby}
    >
      {children}
    </section>
  );
}

export default function Services() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  return (
    <>
      {/* Section A: Services Hero */}
      <section className="services-hero" aria-labelledby="services-hero-heading">
        <div className="services-hero-copy">
          <span className="eyebrow">Our Services · Since 1936</span>
          <h1 id="services-hero-heading">
            Complete water solutions,
            <br />
            <em>rooted in experience.</em>
          </h1>
          <p className="services-hero-desc">
            From drilling artesian water wells in southern and central New Hampshire to matching
            submersible pump systems, certified water testing, custom filtration, and
            hydrofracking — every service is backed by the Patenaude family name and New Hampshire
            Water Well License #1.
          </p>

          <div className="services-hero-actions">
            <Button to="/contact" variant="primary">
              Request an estimate <ArrowUpRight size={16} />
            </Button>
            <a className="text-link" href="tel:6034286060">
              <Phone size={14} aria-hidden="true" /> No water? Call 603-428-6060
            </a>
          </div>
        </div>

        <figure className="services-hero-media">
          <div className="services-media-wrap">
            <ResponsiveImage
              src="/images/well-drilling-rig-site.jpg"
              alt="Contoocook Artesian Well Company fleet of service trucks outfitted with well piping in New Hampshire"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
          <figcaption className="services-media-caption">
            <span>Contoocook Service Fleet</span>
            <span>NH License #1 · Southern &amp; Central NH</span>
          </figcaption>
        </figure>
      </section>

      {/* Section B: Four-Discipline Directory & Service Area */}
      <ServiceSectionBand
        className="services-overview section-pad"
        ariaLabelledby="services-overview-heading"
      >
        <div className="services-overview-grid">
          <div className="services-overview-list-wrap">
            <span className="eyebrow">Four Core Disciplines</span>
            <h2 id="services-overview-heading" className="services-section-title">
              Every stage of dependable
              <br />
              <em>well water service.</em>
            </h2>

            <nav className="services-index-grid" aria-label="Jump to service section">
              {SERVICE_NAV.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="services-index-card"
                  style={{ '--stagger': idx }}
                >
                  <span className="service-no">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="services-index-arrow" aria-hidden="true">
                    Explore section <ArrowUpRight size={14} />
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <aside className="services-area-card">
            <span className="eyebrow">Service Coverage</span>
            <div className="services-area-map-wrap">
              <ServiceAreaMap
                variant="services"
                alt="Contoocook Artesian Well Company service area covering southern and central New Hampshire"
              />
            </div>
            <p>
              Serving homeowners, building contractors, and properties across southern and central
              New Hampshire from our shop in Henniker.
            </p>
          </aside>
        </div>
      </ServiceSectionBand>

      {/* Section C1: 01 Well Drilling */}
      <ServiceSectionBand
        id="water-well-drilling"
        className="service-chapter service-chapter-mist section-pad"
        ariaLabelledby="well-drilling-heading"
      >
        <div className="service-chapter-grid">
          <figure className="service-chapter-frame portrait">
            <div className="services-media-wrap">
              <ResponsiveImage
                src="/contoocook-work.jpg"
                alt="Contoocook Artesian Well Company crew preparing black well piping on a residential property"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="services-media-caption">
              <span>01 · Well Drilling</span>
              <span>Larger Wells · No Extra Cost</span>
            </figcaption>
          </figure>

          <div className="service-chapter-copy">
            <span className="eyebrow">01 / Water Well Drilling</span>
            <h2 id="well-drilling-heading" className="services-section-title">
              Well Drilling — we go
              <br />
              <em>the extra gallon.</em>
            </h2>
            <p>
              Artesian water well drilling in southern and central New Hampshire has been our
              specialty since 1936. In fact, our company has Water Well License #1 from the State
              of New Hampshire. We invest in the drilling rigs, equipment, and people who can get
              the job done correctly. You can trust us not to overdrill or underdrill your well,
              respect your property, and communicate with you during the construction process.
            </p>
            <p>
              What makes us different is our preference for drilling artesian water wells that are
              larger than the standard wells offered by our competitors — providing more water for
              your immediate use, from laundry and irrigation to morning showers.
            </p>

            <h3 className="service-subhead">Why choose us?</h3>
            <ol className="service-numbered-list">
              {WELL_DRILLING_BENEFITS.map((point, idx) => (
                <li key={point} style={{ '--stagger': idx }}>
                  <span className="service-list-num" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>

            <Link className="under-link" to="/contact">
              Request a free cost estimate <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </ServiceSectionBand>

      {/* Section C2: 02 Pump Services */}
      <ServiceSectionBand
        id="pump-service-installation"
        className="service-chapter service-chapter-alabaster section-pad"
        ariaLabelledby="pump-services-heading"
      >
        <div className="service-chapter-grid reversed">
          <div className="service-chapter-copy">
            <span className="eyebrow">02 / Pump Service &amp; Installation</span>
            <h2 id="pump-services-heading" className="services-section-title">
              Pump Services — matching the
              <br />
              <em>right pump to your well.</em>
            </h2>
            <p>
              When drilling is complete, we promptly install a submersible pump system that meets
              the demands of your home for water. The pump is connected to a water tank assembly
              that regulates the flow of water into your home or business.
            </p>
            <p>
              Our pumps maintain proper pressure to keep the flow steady and predictable. When the
              need for pump service arises, we are at your service 7 days a week. Our service staff
              will be at your home quickly, and we will gladly install the pump you need.
            </p>

            <h3 className="service-subhead">Why Choose Us to Install Your Well Pump?</h3>
            <ul className="service-checklist">
              {PUMP_BENEFITS.map((point, idx) => (
                <li key={point} style={{ '--stagger': idx }}>
                  {point}
                </li>
              ))}
            </ul>

            <Link className="under-link" to="/contact">
              Schedule a free consultation <ArrowUpRight size={16} />
            </Link>
          </div>

          <figure className="service-chapter-frame landscape">
            <div className="services-media-wrap">
              <ResponsiveImage
                src="/images/pump-service.jpg"
                alt="Technician servicing a submersible well pump and residential pressure tank manifold"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="services-media-caption">
              <span>02 · Submersible Pump Systems</span>
              <span>7 Days a Week · Henniker Shop Stock</span>
            </figcaption>
          </figure>
        </div>
      </ServiceSectionBand>

      {/* Section C3: 03 Water Testing & Filtration */}
      <ServiceSectionBand
        id="water-testing-filtration"
        className="service-chapter service-chapter-midnight section-pad"
        ariaLabelledby="filtration-heading"
      >
        <div className="service-chapter-grid">
          <figure className="service-chapter-frame landscape dark">
            <div className="services-media-wrap">
              <ResponsiveImage
                src="/images/water-testing.jpg"
                alt="Whole-house water filtration system with residential water testing equipment"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="services-media-caption">
              <span>03 · Water Testing &amp; Filtration</span>
              <span>Custom-Built Systems</span>
            </figcaption>
          </figure>

          <div className="service-chapter-copy dark">
            <span className="eyebrow light">03 / Water Testing &amp; Filtration</span>
            <h2 id="filtration-heading" className="services-section-title light">
              Water Testing &amp; Filtration —
              <br />
              <em>the only way to be sure.</em>
            </h2>
            <p>
              We offer water testing and a variety of water filtration systems to remove
              undesirable, unhealthy, and unsafe minerals and contaminants from your water.
              Arsenic, radon, extremely high acidity and iron are common problems in New Hampshire
              drinking water. Have your water tested yearly.
            </p>
            <p>
              We test the water at your home or with a State of New Hampshire certified lab to
              identify the contaminants and mineral problems of your particular water source. Lab
              results guide us to a filtration system custom made for each home, ensuring the
              perfect fix.
            </p>

            <div className="service-problems-panel">
              <span className="eyebrow light">Common Water Problems</span>
              <p className="service-problems-lead">
                A glass of water looks clear and pure, yet can hide contaminants and minerals that
                affect taste, odor, health value, or corrode plumbing and heating systems:
              </p>
              <ul className="service-problems-grid">
                {WATER_PROBLEMS.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            </div>

            <Link className="under-link light" to="/contact">
              Request a water testing consultation <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </ServiceSectionBand>

      {/* Section C4: 04 Hydrofracking */}
      <ServiceSectionBand
        id="hydrofracking"
        className="service-chapter service-chapter-alabaster section-pad"
        ariaLabelledby="hydrofracking-heading"
      >
        <div className="service-chapter-grid reversed">
          <div className="service-chapter-copy">
            <span className="eyebrow">04 / Hydrofracking Services</span>
            <h2 id="hydrofracking-heading" className="services-section-title">
              Hydrofracking — restoring
              <br />
              <em>well yield naturally.</em>
            </h2>

            <div className="service-stat-callout">
              <strong>99%</strong>
              <span>
                of the time, wells begin producing more water after hydrofracking — for newly
                drilled wells or as an alternative to well deepening.
              </span>
            </div>

            <div className="service-faq-cards">
              <article className="service-faq-card">
                <h3>Would hydrofracking help my existing low-producing well?</h3>
                <p>
                  Yes. Hydrofracking is used to cultivate water from new wells and old wells that
                  may be affected by minerals and incrusted rock fractures.
                </p>
              </article>

              <article className="service-faq-card">
                <h3>How will this process benefit me?</h3>
                <p>
                  The process almost always increases the volume of water from a well and is less
                  expensive than drilling a new well or deepening an existing well — ideal for wells
                  losing capacity.
                </p>
              </article>
            </div>

            <Link className="under-link" to="/contact">
              Request a free hydrofracking consultation <ArrowUpRight size={16} />
            </Link>
          </div>

          <figure className="service-chapter-frame landscape">
            <div className="services-media-wrap">
              <ResponsiveImage
                src="/images/hydrofracking.jpg"
                alt="Contoocook technicians operating hydrofracking well-development gauges and equipment"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="services-media-caption">
              <span>04 · Hydrofracking Equipment</span>
              <span>Well Development</span>
            </figcaption>
          </figure>
        </div>
      </ServiceSectionBand>

      {/* Section D: Service Enquiry / Closing CTA */}
      <CtaStrip
        eyebrow="Let's talk about your water"
        title={
          <>
            Need a well, pump, or water test?
            <br />
            <em>Start with a conversation.</em>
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
