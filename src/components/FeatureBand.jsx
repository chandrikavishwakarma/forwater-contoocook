import { ArrowUpRight } from 'lucide-react';
import { photos } from '../data/site';
import Button from './Button';

export default function FeatureBand() {
  return (
    <section className="feature-band">
      <div className="feature-photo">
        <img src={photos.truck} alt="An original Contoocook well drilling truck" />
      </div>
      <div className="feature-copy">
        <span className="eyebrow light">A family tradition</span>
        <h2>
          We answer the call.
          <br />
          <em>Every day of the week.</em>
        </h2>
        <p>
          When a family is out of water, waiting is not an option. Our service team is on call
          seven days a week to help get your water flowing again.
        </p>
        <Button href="tel:6034286060" variant="outline">
          Call our team <ArrowUpRight size={16} />
        </Button>
      </div>
    </section>
  );
}
