import { memo } from 'react';
import ResponsiveImage from './ResponsiveImage';

function ServiceAreaMap({
  alt = 'Contoocook Artesian Well Company service area covering southern and central New Hampshire from Henniker, NH',
  variant = 'services',
}) {
  return (
    <div className={`nh-map-stage nh-map-stage-${variant}`}>
      <div className="nh-map-canvas">
        <ResponsiveImage
          src="/usa-nh.png"
          alt={alt}
          className="nh-map-img"
          loading="lazy"
          decoding="async"
        />
        <span
          className="nh-map-marker"
          aria-label="Henniker, New Hampshire company location"
        >
          <span className="nh-map-marker-dot" aria-hidden="true" />
          <span className="nh-map-marker-label">Henniker, NH</span>
        </span>
      </div>

      <div className="nh-map-legend" aria-label="Service coverage legend">
        <span className="nh-map-legend-item">
          <span className="nh-map-swatch nh-map-swatch-coverage" aria-hidden="true" />
          <span>Southern &amp; Central NH</span>
        </span>
        <span className="nh-map-legend-item">
          <span className="nh-map-swatch nh-map-swatch-marker" aria-hidden="true" />
          <span>Henniker Shop</span>
        </span>
      </div>
    </div>
  );
}

export default memo(ServiceAreaMap);
