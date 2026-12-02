import { useState } from 'react';
import { ArrowUpRight, ChevronDown, FileText, Phone } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import QuoteSection from '../components/QuoteSection';
import CtaStrip from '../components/CtaStrip';
import ResponsiveImage from '../components/ResponsiveImage';

const TROUBLESHOOTING_GUIDES = [
  {
    num: '01',
    title: 'No Water, No or Low Water Pressure?',
    summary:
      'Step-by-step troubleshooting for faucets or showers: testing pressure cycle spread at the tank hose bib, checking clogged cartridge filters or bypass valves, inspecting circuit breakers and wall switches, and resetting low-pressure cutoff or electronic pump protection.',
    url: 'https://www.forwater.com/_files/ugd/4477a2_40651cffc62f4b04a03dea90752b9f93.pdf',
  },
  {
    num: '02',
    title: 'Is Your Submersible Pump Healthy?',
    summary:
      'A 7-step pump health check you can complete in a few minutes using your kitchen faucet, pressure switch click, and tank gauge to confirm healthy run times above one minute and spot short-cycling early.',
    url: 'https://www.forwater.com/_files/ugd/4477a2_256da54108ca41bf88588d7804ea4cf4.pdf',
  },
  {
    num: '03',
    title: 'Artesian or Dug Well? What is the Difference?',
    summary:
      'Explains how artesian wells sealed into solid bedrock with a 6 1/2-inch borehole compare with shallow dug wells in groundwater filtration, drought resistance, storage capacity, and protection from surface contamination.',
    url: 'https://www.forwater.com/_files/ugd/4477a2_58e714312dcf4c73925ae7ac67e5bec8.pdf',
  },
  {
    num: '04',
    title: 'Getting Your Drill Site Ready',
    summary:
      'Practical drill-site preparation guidelines including overhead clearance (44 ft mast height), access width, minimum setbacks from inclines and septic systems, stable non-porous fill, and mud pit requirements.',
    url: 'https://www.forwater.com/_files/ugd/4477a2_af7ff6b89a8048c3bb54d7b9ed303d3e.pdf',
  },
];

const CARE_MANUALS = [
  {
    num: '01',
    title: 'Taste & Odor Filtration System',
    category: 'Use & Care Manual (PDF)',
    url: 'https://www.forwater.com/_files/ugd/4477a2_92fef774b5174bc88fe64abe9056f1bc.pdf',
  },
  {
    num: '02',
    title: 'Big Blue Filtration System',
    category: 'Use & Care Manual (PDF)',
    url: 'https://www.forwater.com/_files/ugd/4477a2_8322782986c94a4dad66946d184d60c9.pdf',
  },
  {
    num: '03',
    title: 'Reverse Osmosis Drink Water System',
    category: 'Use & Care Manual (PDF)',
    url: 'https://www.forwater.com/_files/ugd/4477a2_f80418df5a9f4744aa075507e163f32e.pdf',
  },
  {
    num: '04',
    title: 'Water Softening System',
    category: 'Use & Care Manual (PDF)',
    url: 'https://www.forwater.com/_files/ugd/4477a2_fabf6f678ee444a6a6f8a8ce3f3a4e03.pdf',
  },
];

const WELL_FAQS = [
  {
    id: 'faq-pressure',
    question: 'What should I check first if I have no water or low water pressure?',
    answer:
      'Attach a garden hose to your well tank hose bib, run it outside, and open it slightly to check flow and verify that your pressure gauge cycles across a 20-pound spread (such as 30 to 50 or 40 to 60 psi). If water flows and the pump cycles, check for a clogged water filtration cartridge or place the filter in bypass mode. If the pump does not run, turn the circuit breaker off for 5 minutes and back on, check the wall switch, and check whether a low-pressure cutoff switch or electronic pump protection system has tripped.',
  },
  {
    id: 'faq-pump-test',
    question: 'How do I test whether my submersible well pump is healthy?',
    answer:
      'Turn on your kitchen sink faucet and go to your well tank without removing the gray pressure-switch cover (it contains live electrical wires). Watch the round pressure gauge and listen for the click when the pump turns on, then close the valve feeding the house (turning the handle 45 degrees) and time how long it takes to click off. Ideally the cycle takes more than one minute; less than 20 seconds indicates your pressure tank may need replacement and needs prompt attention.',
  },
  {
    id: 'faq-artesian-vs-dug',
    question: 'Why does Contoocook drill artesian wells rather than shallow dug wells?',
    answer:
      'Contoocook Artesian Well Company drills artesian wells sealed with steel casing into solid bedrock (ledge) because shallow dug wells draw from upper water tables, are more susceptible to drought, and lack continuous casing against surface runoff. We construct wells with a 6 1/2-inch borehole to provide substantially greater stored water volume for immediate household use.',
  },
  {
    id: 'faq-site-prep',
    question: 'What site preparation is needed before well drilling begins?',
    answer:
      'Virgin ground works best; if fill is required, it must be stable, non-porous material not spread over snow. Keep at least 12 ft to 35 ft of equipment access width depending on setup, 14 ft overhead approach height, 44 ft vertical mast clearance free of trees or power lines, at least 5 ft clearance from steep inclines, and 75 ft from boundary lines, septic systems, or stump dumps whenever possible, along with a 3x3x3 ft mud pit for bentonite slurry.',
  },
];

function ResourceBand({ id, className = '', ariaLabelledby, children }) {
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

export default function Resources() {
  const [openFaqId, setOpenFaqId] = useState(WELL_FAQS[0].id);

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Section A: Resources Hero */}
      <section className="resources-hero" aria-labelledby="resources-hero-heading">
        <div className="resources-hero-copy">
          <span className="eyebrow">Helpful Information · Since 1936</span>
          <h1 id="resources-hero-heading">
            Practical guides for
            <br />
            <em>your water system.</em>
          </h1>
          <p className="resources-hero-desc">
            Whether you are troubleshooting low pressure, checking pump cycle health, preparing a
            drill site, or maintaining filtration equipment, explore Contoocook Artesian Well
            Company&apos;s official homeowner guides and use &amp; care manuals.
          </p>

          <div className="resources-hero-links">
            <a className="under-link" href="#troubleshooting-guides">
              Troubleshooting Guides <ArrowUpRight size={15} />
            </a>
            <a className="under-link" href="#use-care-manuals">
              Use &amp; Care Manuals <ArrowUpRight size={15} />
            </a>
            <a className="text-link resources-phone-link" href="tel:6034286060">
              <Phone size={14} aria-hidden="true" /> 7-Day Service: 603-428-6060
            </a>
          </div>
        </div>

        <figure className="resources-hero-media">
          <div className="resources-media-wrap">
            <ResponsiveImage
              src="/images/resources-crew-field.jpg"
              alt="Contoocook Artesian Well Company service team beside their outfitted well-service trucks in New Hampshire"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
          <figcaption className="resources-media-caption">
            <span>Contoocook Service Team</span>
            <span>On Call 7 Days a Week</span>
          </figcaption>
        </figure>
      </section>

      {/* Section B & C: Free Troubleshooting Guides */}
      <ResourceBand
        id="troubleshooting-guides"
        className="resources-guides section-pad"
        ariaLabelledby="guides-heading"
      >
        <div className="resources-section-header">
          <div>
            <span className="eyebrow">01 / Free Troubleshooting Guides</span>
            <h2 id="guides-heading" className="resources-section-title">
              Diagnose issues &amp; understand
              <br />
              <em>how your well works.</em>
            </h2>
          </div>
          <p className="resources-section-intro">
            When homeowners call with no water or low pressure, our team often walks them through
            these steps first. Download or read each official PDF guide below.
          </p>
        </div>

        <div className="resources-guide-grid">
          {TROUBLESHOOTING_GUIDES.map((guide, idx) => (
            <article
              key={guide.title}
              className="resources-guide-card"
              style={{ '--stagger': idx }}
            >
              <div className="resources-guide-top">
                <span className="service-no">GUIDE / {guide.num}</span>
                <FileText size={16} className="resources-doc-icon" aria-hidden="true" />
              </div>
              <h3>{guide.title}</h3>
              <p>{guide.summary}</p>
              <a
                className="under-link"
                href={guide.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open PDF guide <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </ResourceBand>

      {/* Section D: Expandable Checklists & Well System Q&A */}
      <ResourceBand
        id="well-checklists"
        className="resources-faq section-pad"
        ariaLabelledby="faq-heading"
      >
        <div className="resources-faq-grid">
          <div className="resources-faq-copy">
            <span className="eyebrow">No Water or Pressure? · Quick Checks</span>
            <h2 id="faq-heading" className="resources-section-title">
              Common homeowner
              <br />
              <em>questions answered.</em>
            </h2>
            <p className="resources-faq-lead">
              A few minutes running through these checks may help pinpoint whether a filter
              cartridge, circuit switch, tank, or well pump needs attention.
            </p>

            <div className="resources-accordion">
              {WELL_FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                const panelId = `${item.id}-panel`;
                return (
                  <div
                    key={item.id}
                    className={isOpen ? 'resources-faq-item open' : 'resources-faq-item'}
                  >
                    <button
                      type="button"
                      className="resources-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(item.id)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown size={17} aria-hidden="true" />
                    </button>
                    <div id={panelId} className="resources-faq-panel" hidden={!isOpen}>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <figure className="resources-faq-media">
            <div className="resources-media-wrap">
              <ResponsiveImage
                src="/images/pump-service.jpg"
                alt="Technician checking a residential pressure tank and brass manifold assembly"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="resources-media-caption">
              <span>Submersible Pump &amp; Tank Assembly</span>
              <span>7-Day Service Available</span>
            </figcaption>
          </figure>
        </div>
      </ResourceBand>

      {/* Section E: Use & Care Manuals (Dark Band) */}
      <ResourceBand
        id="use-care-manuals"
        className="resources-manuals section-pad"
        ariaLabelledby="manuals-heading"
      >
        <div className="resources-manuals-grid">
          <figure className="resources-manuals-media">
            <div className="resources-media-wrap">
              <ResponsiveImage
                src="/images/water-testing.jpg"
                alt="Whole-house water filtration tanks with water quality test equipment"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="resources-media-caption light">
              <span>Water Filtration &amp; Treatment</span>
              <span>Maintenance Documentation</span>
            </figcaption>
          </figure>

          <div className="resources-manuals-copy">
            <span className="eyebrow light">02 / Use and Care Manuals</span>
            <h2 id="manuals-heading" className="resources-section-title light">
              Documents for troubleshooting
              <br />
              <em>and maintenance.</em>
            </h2>
            <p className="resources-manuals-lead">
              Keep your home filtration and water softening equipment running reliably with the
              official Contoocook use and care manual for your system.
            </p>

            <div className="resources-manual-list">
              {CARE_MANUALS.map((manual, idx) => (
                <a
                  key={manual.title}
                  className="resources-manual-row"
                  href={manual.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--stagger': idx }}
                >
                  <span className="resources-manual-num">{manual.num}</span>
                  <div className="resources-manual-text">
                    <strong>{manual.title}</strong>
                    <span>{manual.category}</span>
                  </div>
                  <ArrowUpRight size={17} className="resources-manual-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </ResourceBand>

      {/* Section F: Official Customer Review from forwater.com/resources */}
      <QuoteSection
        eyebrow="Customer Feedback"
        quote="“You were completely responsive and you made a stressful situation as easy as possible. The outcome was a great fresh water system and the installation was accomplished professionally and on time. The equipment was perfectly located in an out of the way area. Your price beat the competition by a good amount and I can’t say enough about how easy it was to work with you. I strongly recommend you to anyone in need of a water system professional.”"
        author="Dave Benson, Chester, NH"
      />

      {/* Section G: Closing Enquiry CTA */}
      <CtaStrip
        eyebrow="Still need a hand?"
        title={
          <>
            Real people on the line.
            <br />
            <em>Seven days a week.</em>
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
