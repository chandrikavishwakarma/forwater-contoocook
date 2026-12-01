import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/site';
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
  return (
    <>
      <Hero />

      <HeritageShowcaseSection />

      <StatsBand />

      <RigShowcaseSection />

      <section className="section-pad services-home">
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
          {services.map((service) => (
            <ServiceCard key={service.n} service={service} variant="row" />
          ))}
        </div>
      </section>

      <ServiceGallery />


      <TestimonialsSection />

      <ProudMembers />

      {/* <CtaStrip
        eyebrow="Need a hand?"
        title={
          <>
            No water? <em>No problem.</em>
          </>
        }
        href="tel:6034286060"
        ctaContent={
          <>
            Call 603-428-6060 <ArrowUpRight size={16} />
          </>
        }
      /> */}
    </>
  );
}
