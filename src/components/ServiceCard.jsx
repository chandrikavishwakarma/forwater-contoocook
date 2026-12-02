import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Droplets } from 'lucide-react';

function ServiceCard({ service, variant = 'row', style }) {
  if (variant === 'detail') {
    return (
      <article className="service-detail" id={service.slug} style={style}>
        <span className="service-no">{service.n} / SERVICE</span>
        <div>
          <h2>{service.title}</h2>
          <p>{service.text}</p>
          <span className="detail-tag">{service.tag}</span>
        </div>
        <Droplets className="detail-icon" />
      </article>
    );
  }

  return (
    <Link className="service-row" to="/services" style={style}>
      <span className="service-no">{service.n}</span>
      <span className="service-name">{service.title}</span>
      <span className="service-tag">{service.tag}</span>
      <ArrowUpRight className="service-arrow" />
    </Link>
  );
}

export default memo(ServiceCard);
