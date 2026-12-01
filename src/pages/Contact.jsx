import { ArrowUpRight, MapPin } from 'lucide-react';
import { company } from '../data/site';
import PageIntro from '../components/PageIntro';

export default function Contact() {
  return (
    <>
      <PageIntro
        kicker="Get in touch"
        title={
          <>
            When water matters,
            <br />
            <em>we're here.</em>
          </>
        }
        copy="For new projects, questions or an out-of-water emergency, get in touch with our team in Henniker, New Hampshire."
      />

      <section className="section-pad contact-layout">
        <div className="contact-main">
          <span className="eyebrow">Call us first</span>
          <a className="big-phone" href="tel:6034286060">
            603-428-6060 <ArrowUpRight />
          </a>
          <p>
            Our technicians are on call seven days a week for prompt well pump service. Office
            hours are Monday–Friday, 7am–5pm.
          </p>
          <a className="under-link" href="mailto:info@forwater.com">
            info@forwater.com <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="contact-card">
          <MapPin />
          <span className="eyebrow">Visit / Write to us</span>
          <h2>
            Contoocook Artesian
            <br />
            Well Company
          </h2>
          <p>{company.address}</p>
          <a
            className="under-link"
            href="https://maps.google.com/?q=524+Weare+Road+Henniker+NH+03242"
            target="_blank"
            rel="noreferrer"
          >
            Get directions <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
