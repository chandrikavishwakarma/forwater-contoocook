import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/site';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import Hero from '../components/Hero';
import HeritageShowcaseSection from '../components/HeritageShowcaseSection';
import StatsBand from '../components/StatsBand';
import RigShowcaseSection from '../components/RigShowcaseSection';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import ServiceGallery from '../components/ServiceGallery';
import ProudMembers from '../components/ProudMembers';
import TestimonialsSection from '../components/TestimonialsSection';
import CtaStrip from '../components/CtaStrip';

export default function Home() {
  const { ref: servicesRef, revealClass: servicesReveal } = useRevealOnScroll({
    threshold: 0.12,
  });

  return (
    <>
      <Hero />

      <HeritageShowcaseSection />

      <StatsBand />

      <RigShowcaseSection />

      <section
        ref={servicesRef}
        className={['section-pad', 'services-home', servicesReveal].filter(Boolean).join(' ')}
      >
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Complete water solutions.
              <br />
              <em>From the ground up.</em>
            </>
          }
          action={
            <Link className="under-link" to="/services">
              View all services <ArrowUpRight size={16} />
            </Link>
          }
        />
        <div className="service-list">
          {services.map((service, idx) => (
            <ServiceCard
              key={service.n}
              service={service}
              variant="row"
              style={{ '--stagger': idx }}
            />
          ))}
        </div>
      </section>

      <ServiceGallery />

      <ProudMembers />

      <TestimonialsSection />

    </>
  );
}
