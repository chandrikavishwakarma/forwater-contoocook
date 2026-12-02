import { memo, useId } from 'react';

function HeritageBadge({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const topArcId = `heritage-top-${uid}`;
  const bottomArcId = `heritage-bottom-${uid}`;

  return (
    <div
      className={`heritage-badge${className ? ` ${className}` : ''}`}
      role="img"
      aria-label="90+ Years, Family Owned, Henniker, NH, Serving New Hampshire Since 1936"
    >
      <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
        <defs>
          <path id={topArcId} d="M 30,100 A 70,70 0 1,1 170,100" />
          <path id={bottomArcId} d="M 21,100 A 79,79 0 0,0 179,100" />
        </defs>

        <circle cx="100" cy="100" r="98" fill="#6F2E6A" />
        <circle cx="100" cy="100" r="91" fill="none" stroke="#C5A467" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="56" fill="none" stroke="#C5A467" strokeWidth="1.25" />

        <text
          fill="#C5A467"
          fontFamily="'DM Sans', sans-serif"
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="1.35"
        >
          <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
            • FAMILY OWNED • HENNIKER, NH •
          </textPath>
        </text>

        <text
          fill="#C5A467"
          fontFamily="'DM Sans', sans-serif"
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="1.15"
        >
          <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
            • SERVING NEW HAMPSHIRE SINCE 1936 •
          </textPath>
        </text>

        <text
          x="100"
          y="108"
          textAnchor="middle"
          fill="#F8F7F4"
          fontFamily="'Cormorant Garamond', serif"
          fontSize="50"
          fontWeight="600"
          letterSpacing="-1"
        >
          90+
        </text>

        <text
          x="100"
          y="129"
          textAnchor="middle"
          fill="#C5A467"
          fontFamily="'DM Sans', sans-serif"
          fontSize="11.5"
          fontWeight="600"
          letterSpacing="3.4"
        >
          YEARS
        </text>
      </svg>
    </div>
  );
}

export default memo(HeritageBadge);
