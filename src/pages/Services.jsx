import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/site';
import PageIntro from '../components/PageIntro';
import ServiceCard from '../components/ServiceCard';
import CtaStrip from '../components/CtaStrip';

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
      <PageIntro
        kicker="Our capabilities"
        title={
          <>
            Water solutions,
            <br />
            <em>rooted in experience.</em>
          </>
        }
        copy="From drilling a new artesian well to restoring pressure and improving water quality, our team brings generations of practical experience to every job."
      />

      <section className="section-pad service-detail-list">
        {services.map((service) => (
          <ServiceCard key={service.n} service={service} variant="detail" />
        ))}
      </section>

      <CtaStrip
        eyebrow="Let's talk about your water"
        title={
          <>
            Start with a <em>conversation.</em>
          </>
        }
        href="tel:6034286060"
        ctaContent={
          <>
            Call our team <ArrowUpRight />
          </>
        }
      />
    </>
  );
}
