import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { company } from '../data/site';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import Button from '../components/Button';
import CtaStrip from '../components/CtaStrip';
import ServiceAreaMap from '../components/ServiceAreaMap';
import ResponsiveImage from '../components/ResponsiveImage';

const SUBJECT_OPTIONS = [
  'Water Well Drilling',
  'Pump Service & Installation',
  'Water Testing & Filtration',
  'Hydrofracking',
  'General Question',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  subject: SUBJECT_OPTIONS[0],
  message: '',
  isEmergency: false,
};

function ContactBand({ id, className = '', ariaLabelledby, children }) {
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

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  const emailTrim = values.email.trim();
  if (!emailTrim) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
    errors.email = 'Please enter a valid email address.';
  }
  const phoneTrim = values.phone.trim();
  if (phoneTrim && !/^[0-9()+\-\s.]{7,20}$/.test(phoneTrim)) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please include a brief description of how we can help (at least 10 characters).';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | drafted
  const [mailtoHref, setMailtoHref] = useState('');
  const submitTimerRef = useRef(0);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
    if (status === 'drafted') {
      setStatus('idle');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    setErrors({});
    setStatus('submitting');

    const subjectPrefix = form.isEmergency ? '[URGENT SERVICE] ' : '';
    const emailSubject = `${subjectPrefix}Website Enquiry: ${form.subject} — ${form.name.trim()}`;
    const emailBody = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim() || 'Not provided'}`,
      `Topic: ${form.subject}`,
      `Emergency (Out of water / low pressure): ${form.isEmergency ? 'Yes' : 'No'}`,
      '',
      'Message:',
      form.message.trim(),
    ].join('\n');

    const href = `mailto:${company.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    setMailtoHref(href);

    if (submitTimerRef.current) {
      window.clearTimeout(submitTimerRef.current);
    }
    submitTimerRef.current = window.setTimeout(() => {
      submitTimerRef.current = 0;
      setStatus('drafted');
      window.location.href = href;
    }, 250);
  };

  return (
    <>
      {/* Section A: Contact Hero */}
      <section className="contact-hero" aria-labelledby="contact-hero-heading">
        <div className="contact-hero-copy">
          <span className="eyebrow">Contact Us · Henniker, New Hampshire</span>
          <h1 id="contact-hero-heading">
            When water matters,
            <br />
            <em>we&apos;re here.</em>
          </h1>
          <p className="contact-hero-desc">
            Whether you are experiencing no water, need well pump troubleshooting, or are planning
            a new artesian well project, Contoocook Artesian Well Company is ready to help seven
            days a week.
          </p>

          <div className="contact-hero-actions">
            <Button href="tel:6034286060" variant="primary">
              <Phone size={15} aria-hidden="true" /> Call {company.phone}
            </Button>
            <a className="text-link contact-email-link" href={`mailto:${company.email}`}>
              <Mail size={14} aria-hidden="true" /> {company.email}
            </a>
          </div>
        </div>

        <figure className="contact-hero-media">
          <div className="contact-media-wrap">
            <ResponsiveImage
              src="/images/resources-crew-field.jpg"
              alt="Contoocook Artesian Well Company crew standing beside their service fleet in New Hampshire"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
          <figcaption className="contact-media-caption">
            <span>Contoocook Service Team</span>
            <span>Service 7 Days a Week</span>
          </figcaption>
        </figure>
      </section>

      {/* Section B: Emergency Service & Office Availability */}
      <ContactBand
        id="emergency-service"
        className="contact-availability section-pad"
        ariaLabelledby="availability-heading"
      >
        <div className="contact-availability-grid">
          <div className="contact-availability-copy">
            <span className="eyebrow">Emergency Water Service · Southern NH</span>
            <h2 id="availability-heading" className="contact-section-title">
              The first and only number
              <br />
              <em>to call for well service.</em>
            </h2>
            <p>
              When you need emergency water service, Contoocook Artesian Well Company is the first
              and only number to call. Don&apos;t call the plumber if there&apos;s no water coming
              from the faucet and your house is served by a water well.
            </p>
            <p>
              In all likelihood, the issue is the submersible pump system which brings water from
              the well into the home. Diagnosing pump problems and getting your water running again
              is our specialty.
            </p>
            <a className="big-phone" href="tel:6034286060">
              {company.phone} <ArrowUpRight />
            </a>
          </div>

          <div className="contact-hours-stack">
            <article className="contact-info-card">
              <div className="contact-info-head">
                <Phone size={18} aria-hidden="true" />
                <span className="eyebrow">Emergency Service · 7 Days a Week</span>
              </div>
              <h3>Immediate Technician Paging</h3>
              <p>
                Call our number and a service technician will be paged immediately. He will return
                your call right away, discuss your concerns with you, and schedule a visit to fix
                the problem.
              </p>
              <a className="under-link" href="tel:6034286060">
                Call {company.phone} <ArrowUpRight size={15} />
              </a>
            </article>

            <article className="contact-info-card">
              <div className="contact-info-head">
                <Clock size={18} aria-hidden="true" />
                <span className="eyebrow">Office Hours · Mon–Fri, 7am–5pm</span>
              </div>
              <h3>Live Dispatch &amp; Scheduling</h3>
              <p>
                Our dispatcher is ready to answer your questions, troubleshoot problems, and
                arrange for a service crew to visit your location if necessary.
              </p>
              <a className="under-link" href={`mailto:${company.email}`}>
                Email {company.email} <ArrowUpRight size={15} />
              </a>
            </article>
          </div>
        </div>
      </ContactBand>

      {/* Section C: Service & General Enquiry Form */}
      <ContactBand
        id="enquiry-form"
        className="contact-form-section section-pad"
        ariaLabelledby="enquiry-heading"
      >
        <div className="contact-form-grid">
          <div className="contact-direct-summary">
            <span className="eyebrow">Send an Enquiry</span>
            <h2 id="enquiry-heading" className="contact-section-title">
              Request service, water testing,
              <br />
              <em>or a well estimate.</em>
            </h2>
            <p className="contact-direct-desc">
              Share your project details or question below to prepare an email enquiry directly to
              our Henniker office. For an active out-of-water situation, calling{' '}
              <a href="tel:6034286060" className="inline-tel-link">
                {company.phone}
              </a>{' '}
              reaches our on-call technician fastest.
            </p>

            <dl className="contact-facts-list">
              <div>
                <dt>Company</dt>
                <dd>Contoocook Artesian Well Co.</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href="tel:6034286060">{company.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </dd>
              </div>
              <div>
                <dt>Office Hours</dt>
                <dd>Monday – Friday, 7:00am to 5:00pm</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{company.address}</dd>
              </div>
            </dl>
          </div>

          <form
            className="contact-form-card"
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="enquiry-heading"
          >
            <div className="contact-field-row">
              <div className="contact-field">
                <label htmlFor="contact-name">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  placeholder="Jane Doe"
                />
                {errors.name && (
                  <span id="error-name" className="contact-field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <span id="error-email" className="contact-field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="contact-field-row">
              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  placeholder="603-555-0140"
                />
                {errors.phone && (
                  <span id="error-phone" className="contact-field-error" role="alert">
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Service / Enquiry Topic</label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                >
                  {SUBJECT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                How Can We Help? <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                placeholder="Tell us about your town/property, well or pump issue, or service request..."
              />
              {errors.message && (
                <span id="error-message" className="contact-field-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <label className="contact-checkbox-row" htmlFor="contact-emergency">
              <input
                id="contact-emergency"
                name="isEmergency"
                type="checkbox"
                checked={form.isEmergency}
                onChange={handleChange}
              />
              <span>
                This is an emergency water service request (out of water or sudden loss of
                pressure)
              </span>
            </label>

            {form.isEmergency && (
              <div className="contact-emergency-note" role="status">
                For fastest emergency response 7 days a week, please call{' '}
                <a href="tel:6034286060">{company.phone}</a> so our technician can be paged
                immediately.
              </div>
            )}

            <div className="contact-form-footer">
              <Button
                type="submit"
                variant="primary"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Preparing email...' : 'Send Enquiry via Email'}{' '}
                <ArrowUpRight size={16} />
              </Button>
              <span className="contact-form-note">
                Opens a pre-filled draft to {company.email} in your email app.
              </span>
            </div>

            {status === 'drafted' && (
              <div className="contact-form-feedback" role="status" aria-live="polite">
                <strong>Enquiry draft prepared for {company.email}.</strong>
                <p>
                  Because this static site does not use a server-side form API, your email client
                  opens with your details pre-filled. If your email app did not open automatically,{' '}
                  <a href={mailtoHref}>click here to open the draft</a> or call{' '}
                  <a href="tel:6034286060">{company.phone}</a>.
                </p>
              </div>
            )}
          </form>
        </div>
      </ContactBand>

      {/* Section D: Henniker Location & Coverage */}
      <ContactBand
        id="location"
        className="contact-location section-pad"
        ariaLabelledby="location-heading"
      >
        <div className="contact-location-grid">
          <div className="contact-location-card">
            <MapPin size={22} aria-hidden="true" />
            <span className="eyebrow light">Visit / Write to Us</span>
            <h2 id="location-heading">
              Contoocook Artesian
              <br />
              <em>Well Company</em>
            </h2>
            <p className="contact-location-address">{company.address}</p>
            <p className="contact-location-meta">
              Shop and pumps/components inventory located in Henniker, NH · Serving Southern and
              Central New Hampshire since 1936.
            </p>
            <a
              className="under-link light"
              href="https://maps.google.com/?q=524+Weare+Road+Henniker+NH+03242"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions on Google Maps <ArrowUpRight size={16} />
            </a>
          </div>

          <figure className="contact-map-frame">
            <div className="contact-media-wrap">
              <ServiceAreaMap
                variant="contact"
                alt="Contoocook Artesian Well Company service coverage map for southern and central New Hampshire"
              />
            </div>
            <figcaption className="contact-media-caption">
              <span>524 Weare Road, Henniker, NH 03242</span>
              <span>Southern &amp; Central NH</span>
            </figcaption>
          </figure>
        </div>
      </ContactBand>

      {/* Section E: Closing CTA */}
      <CtaStrip
        eyebrow="7 Days a Week · 603-428-6060"
        title={
          <>
            No water? <em>No problem.</em>
          </>
        }
        href="tel:6034286060"
        ctaContent={
          <>
            Call {company.phone} <ArrowUpRight size={16} />
          </>
        }
      />
    </>
  );
}
