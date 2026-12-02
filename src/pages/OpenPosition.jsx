import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company } from '../data/site';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import Button from '../components/Button';
import CtaStrip from '../components/CtaStrip';
import ResponsiveImage from '../components/ResponsiveImage';

const INDEED_LISTING_URL =
  'https://www.indeed.com/job/well-driller-drillers-helper-pump-technician-d1e99afe03d51f3a';

const INDUSTRY_ASPECTS = [
  {
    num: '01',
    title: 'Hands-On Technical Work',
    text: 'Work directly with mechanical drilling rigs, submersible pumps, pressure tanks, and residential water filtration systems.',
  },
  {
    num: '02',
    title: 'Practical Problem-Solving',
    text: 'Help diagnose low water pressure, pump system faults, and water-quality challenges across real New Hampshire job sites.',
  },
  {
    num: '03',
    title: 'Water Well Systems & Equipment',
    text: 'Gain practical familiarity with artesian well construction, bedrock casing, drilling equipment, and pump assemblies.',
  },
  {
    num: '04',
    title: 'Field Operations & Essential Service',
    text: 'Develop field experience supporting homeowners, builders, and properties across southern and central New Hampshire.',
  },
];

const CAREER_AREAS = [
  {
    num: '01',
    title: 'Well Drilling',
    category: 'Career Area (Informational)',
    description:
      'Field operations centered on artesian water well drilling across residential and commercial properties in southern and central New Hampshire.',
  },
  {
    num: '02',
    title: "Drilling Assistant / Driller's Helper",
    category: 'Career Area (Informational)',
    description:
      'Supporting site setup, equipment staging, pipe handling, and safe day-to-day drilling crew operations.',
  },
  {
    num: '03',
    title: 'Pump Systems & Service',
    category: 'Career Area (Informational)',
    description:
      'Installing submersible pump assemblies and water tanks, troubleshooting pressure problems, and responding to service calls.',
  },
  {
    num: '04',
    title: 'Field Operations & Technical Support',
    category: 'Career Area (Informational)',
    description:
      'Supporting water testing workflows, custom filtration installation, hydrofracking well development, and Henniker shop operations.',
  },
];

const VALUABLE_QUALITIES = [
  'Reliability and personal responsibility',
  'Teamwork and clear communication',
  'Practical problem-solving',
  'Willingness to learn technical water well equipment',
  'Attention to detail on residential properties',
  'Interest in hands-on field work',
];

const APPLICATION_STEPS = [
  {
    num: '01',
    title: 'Explore Available Positions',
    text: 'Review our Open Positions section and the general areas of field and service work across Contoocook Artesian Well Company.',
  },
  {
    num: '02',
    title: 'Review the Job Requirements',
    text: 'Consult the verified external listing on Indeed for any active role overview, responsibilities, and posting details.',
  },
  {
    num: '03',
    title: 'Apply Through the Verified Job Listing',
    text: 'Submit your application directly via our official Indeed link, or send an introductory enquiry to our office.',
  },
  {
    num: '04',
    title: 'Contact the Company for Additional Information',
    text: 'Call 603-428-6060 or email info@forwater.com if you would like more information about potential opportunities.',
  },
];

function CareersBand({ id, className = '', ariaLabelledby, children }) {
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

export default function OpenPosition() {
  return (
    <>
      {/* Section A: Careers Hero */}
      <section className="careers-hero" aria-labelledby="careers-hero-heading">
        <div className="careers-hero-copy">
          <span className="eyebrow">Careers · Open Positions</span>
          <h1 id="careers-hero-heading">
            Build Your Career
            <br />
            <em>Beneath the Surface.</em>
          </h1>
          <p className="careers-hero-desc">
            Join the Contoocook Artesian Well Company team and become part of the people who help
            keep dependable water systems flowing across southern and central New Hampshire.
          </p>

          <div className="careers-hero-actions">
            <Button href="#open-positions" variant="primary">
              Explore Open Positions <ArrowUpRight size={16} />
            </Button>
            <Link className="under-link" to="/contact">
              Contact our team <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <figure className="careers-hero-media">
          <div className="careers-media-wrap">
            <ResponsiveImage
              src="/images/resources-crew-field.jpg"
              alt="Contoocook Artesian Well Company field service team standing beside their service trucks"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
          <figcaption className="careers-media-caption">
            <span>Contoocook Artesian Well Team</span>
            <span>Henniker, New Hampshire · Since 1936</span>
          </figcaption>
        </figure>
      </section>

      {/* Section B: Join Our Team */}
      <CareersBand
        id="join-our-team"
        className="careers-intro section-pad"
        ariaLabelledby="join-team-heading"
      >
        <div className="careers-split">
          <figure className="careers-frame portrait">
            <div className="careers-media-wrap">
              <ResponsiveImage
                src="/contoocook-work.jpg"
                alt="Contoocook Artesian Well Company crew preparing black well piping on a residential job"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="careers-media-caption">
              <span>Field Installation &amp; Piping</span>
              <span>Southern &amp; Central NH</span>
            </figcaption>
          </figure>

          <div className="careers-copy">
            <span className="eyebrow">Join Our Team</span>
            <h2 id="join-team-heading" className="careers-section-title">
              Join our Contoocook Artesian Well Team
              <br />
              <em>to build a fulfilling career.</em>
            </h2>
            <p>
              Based in Henniker, New Hampshire, Contoocook Artesian Well Company has served homes
              and businesses across southern and central New Hampshire since 1936. Our work spans
              artesian water well drilling, submersible pump installation and 7-day emergency
              service, water testing and filtration, and hydrofracking.
            </p>
            <p>
              Every project relies on dependable equipment, practical skill, and people who take
              pride in reliable workmanship and respectful service on every property.
            </p>
          </div>
        </div>
      </CareersBand>

      {/* Section C: Why Consider a Career in This Industry? */}
      <CareersBand
        id="industry-work"
        className="careers-nature section-pad"
        ariaLabelledby="industry-work-heading"
      >
        <div className="careers-section-header">
          <div>
            <span className="eyebrow">Working in Water Systems</span>
            <h2 id="industry-work-heading" className="careers-section-title">
              Practical work that keeps
              <br />
              <em>homes running.</em>
            </h2>
          </div>
          <p className="careers-section-intro">
            Careers across the water well and pump service industry center on hands-on technical
            craftsmanship, equipment knowledge, and dependable field operations.
          </p>
        </div>

        <div className="careers-nature-grid">
          {INDUSTRY_ASPECTS.map((item, idx) => (
            <article
              key={item.num}
              className="careers-nature-card"
              style={{ '--stagger': idx }}
            >
              <span className="service-no">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </CareersBand>

      {/* Section D: Career Areas */}
      <CareersBand
        id="career-areas"
        className="careers-areas section-pad"
        ariaLabelledby="career-areas-heading"
      >
        <div className="careers-section-header">
          <div>
            <span className="eyebrow">Explore Career Areas</span>
            <h2 id="career-areas-heading" className="careers-section-title">
              Areas of work across
              <br />
              <em>our operations.</em>
            </h2>
          </div>
          <p className="careers-section-intro">
            These categories outline general career areas within water well drilling and pump
            service — not confirmed open vacancies in every area. Check Current Open Positions below
            or reach out to enquire.
          </p>
        </div>

        <div className="careers-areas-grid">
          {CAREER_AREAS.map((area, idx) => (
            <article
              key={area.title}
              className="careers-area-card"
              style={{ '--stagger': idx }}
            >
              <div className="careers-area-top">
                <span className="service-no">{area.num}</span>
                <span className="careers-area-tag">{area.category}</span>
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <Link className="under-link" to="/contact">
                Enquire about this area <ArrowUpRight size={15} />
              </Link>
            </article>
          ))}
        </div>
      </CareersBand>

      {/* Section E: Current Open Positions */}
      <CareersBand
        id="open-positions"
        className="careers-openings section-pad"
        ariaLabelledby="open-positions-heading"
      >
        <div className="careers-openings-inner">
          <div className="careers-openings-copy">
            <span className="eyebrow light">Official Job Portal · Indeed</span>
            <h2 id="open-positions-heading" className="careers-section-title light">
              Current Open Positions
            </h2>
            <p className="careers-openings-lead">
              Contoocook Artesian Well Company links to Indeed for published job vacancies.
              Automated verification of the Indeed URL could not confirm whether a specific listing
              is currently active, so we do not list unverified open positions here.
            </p>
            <p className="careers-openings-notice">
              Interested in joining our team? Contact Contoocook Artesian Well Company to enquire
              about current and future opportunities.
            </p>
          </div>

          <div className="careers-openings-panel">
            <span className="eyebrow">Apply or Enquire</span>
            <h3>Connect With Our Henniker Office</h3>
            <p>
              Reach out directly through our Contact page to introduce yourself, or check our
              official Indeed posting link in a new tab.
            </p>
            <div className="careers-openings-actions">
              <Button to="/contact" variant="primary">
                Contact Our Team <ArrowUpRight size={16} />
              </Button>
              <a
                className="under-link"
                href={INDEED_LISTING_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Check Official Indeed Listing <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </CareersBand>

      {/* Section F & G: Skills and Qualities + Application Process */}
      <CareersBand
        id="applying-guide"
        className="careers-guidance section-pad"
        ariaLabelledby="qualities-heading"
      >
        <div className="careers-guidance-grid">
          <div className="careers-qualities-col">
            <span className="eyebrow">Skills &amp; Qualities</span>
            <h2 id="qualities-heading" className="careers-section-title">
              Qualities relevant to
              <br />
              <em>field-service careers.</em>
            </h2>
            <p className="careers-guidance-intro">
              These general qualities are commonly valuable in technical field-service and well-rig
              work across our industry:
            </p>
            <ul className="careers-qualities-list">
              {VALUABLE_QUALITIES.map((quality) => (
                <li key={quality}>{quality}</li>
              ))}
            </ul>
          </div>

          <div className="careers-process-col">
            <span className="eyebrow">Application Process</span>
            <h2 className="careers-section-title">
              How to apply
              <br />
              <em>and get in touch.</em>
            </h2>
            <ol className="careers-steps-list">
              {APPLICATION_STEPS.map((step, idx) => (
                <li
                  key={step.num}
                  className="careers-step-item"
                  style={{ '--stagger': idx }}
                >
                  <span className="careers-step-num" aria-hidden="true">
                    {step.num}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </CareersBand>

      {/* Field Environment Visual Storytelling */}
      <CareersBand
        id="work-environment"
        className="careers-environment section-pad"
        ariaLabelledby="environment-heading"
      >
        <div className="careers-env-header">
          <div>
            <span className="eyebrow">Our Working Environment</span>
            <h2 id="environment-heading" className="careers-section-title">
              From wellheads in the field
              <br />
              <em>to systems inside the home.</em>
            </h2>
          </div>
          <p className="careers-section-intro">
            Work takes place across residential well sites in southern and central New Hampshire as
            well as indoor submersible pump, pressure tank, and water treatment installations.
          </p>
        </div>

        <div className="careers-env-gallery">
          <figure className="careers-frame">
            <div className="careers-media-wrap landscape">
              <ResponsiveImage
                src="/images/hydrofracking.jpg"
                alt="Contooc field truck and technicians monitoring wellhead pressure gauges"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="careers-media-caption">
              <span>Field Well Development</span>
              <span>Outdoor Rig &amp; Wellhead Work</span>
            </figcaption>
          </figure>

          <figure className="careers-frame">
            <div className="careers-media-wrap landscape">
              <ResponsiveImage
                src="/images/pump-service.jpg"
                alt="Technician servicing a residential well pressure tank and submersible pump manifold"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="careers-media-caption">
              <span>Pump &amp; Tank Systems</span>
              <span>Indoor Service &amp; Installation</span>
            </figcaption>
          </figure>
        </div>
      </CareersBand>

      {/* Company Contact Details + Section H: Final CTA */}
      <section className="careers-company-bar section-pad" aria-label="Company contact details">
        <div className="careers-company-grid">
          <div>
            <span className="eyebrow">Henniker Office</span>
            <p className="careers-company-title">{company.name}</p>
          </div>
          <div className="careers-company-item">
            <MapPin size={16} aria-hidden="true" />
            <span>{company.address}</span>
          </div>
          <div className="careers-company-item">
            <Phone size={16} aria-hidden="true" />
            <a href="tel:6034286060">{company.phone}</a>
          </div>
          <div className="careers-company-item">
            <Mail size={16} aria-hidden="true" />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
        </div>
      </section>

      <CtaStrip
        eyebrow="Careers · Contoocook Artesian Well Co."
        title={
          <>
            Your Next Opportunity Starts Here.
          </>
        }
        to="/contact"
        ctaContent={
          <>
            Contact Our Team <ArrowUpRight size={16} />
          </>
        }
      />
    </>
  );
}