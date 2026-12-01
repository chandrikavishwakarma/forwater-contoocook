import { ArrowUpRight } from 'lucide-react';

export default function ResourceCard({ index, title, description, url }) {
  return (
    <a className="resource-card" href={url} target="_blank" rel="noreferrer">
      <span className="service-no">GUIDE / 0{index + 1}</span>
      <h2>{title}</h2>
      <p>{description}</p>
      <span className="under-link">
        Read guide <ArrowUpRight size={16} />
      </span>
    </a>
  );
}
