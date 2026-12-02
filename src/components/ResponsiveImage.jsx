const IMAGE_METADATA = {
  '/Gemini_Generated_Image_1t2ui01t2ui01t2u.png': {
    width: 1200,
    height: 896,
    srcSet: '/responsive/brand-logo-204.png 204w, /responsive/brand-logo-408.png 408w',
    defaultSizes: '(max-width: 680px) 84px, 102px',
  },
  '/Gemini_Generated_Image_nm8gh5nm8gh5nm8g.png': {
    width: 2726,
    height: 1536,
    srcSet: '/responsive/hero-900.jpg 900w, /responsive/hero-1600.jpg 1600w',
    type: 'image/jpeg',
    usePicture: true,
    defaultSizes: '(max-width: 680px) 92vw, (max-width: 1100px) 48vw, 680px',
  },
  '/contoocook-owner.png': {
    width: 1792,
    height: 2390,
    srcSet: '/responsive/owner-520.jpg 520w, /responsive/owner-960.jpg 960w',
    type: 'image/jpeg',
    usePicture: true,
    defaultSizes: '(max-width: 680px) 86vw, 320px',
  },
  '/contoocook-vice.png': {
    width: 1880,
    height: 2272,
    srcSet: '/responsive/vice-520.jpg 520w, /responsive/vice-960.jpg 960w',
    type: 'image/jpeg',
    usePicture: true,
    defaultSizes: '(max-width: 680px) 86vw, 320px',
  },
  '/handpump2.jpg': {
    width: 1200,
    height: 1600,
    srcSet: '/responsive/handpump2-560.jpg 560w, /responsive/handpump2-960.jpg 960w',
    defaultSizes: '(max-width: 680px) 92vw, (max-width: 1100px) 44vw, 480px',
  },
  '/images/history-first-job.jpg': {
    width: 2134,
    height: 1376,
    srcSet: '/responsive/history-first-job-720.jpg 720w, /responsive/history-first-job-1280.jpg 1280w',
    defaultSizes: '(max-width: 680px) 92vw, (max-width: 1100px) 46vw, 620px',
  },
  '/images/history-vintage-chevy-rig.jpg': {
    width: 1493,
    height: 590,
    srcSet:
      '/responsive/history-vintage-chevy-rig-760.jpg 760w, /responsive/history-vintage-chevy-rig-1280.jpg 1280w',
    defaultSizes: '(max-width: 680px) 92vw, (max-width: 1100px) 48vw, 680px',
  },
  '/images/hydrofracking.jpg': {
    width: 1200,
    height: 896,
    srcSet: '/responsive/hydrofracking-600.jpg 600w, /responsive/hydrofracking-1080.jpg 1080w',
    defaultSizes: '(max-width: 680px) 92vw, (max-width: 1100px) 46vw, 560px',
  },
  '/images/pump-service.jpg': {
    width: 1200,
    height: 896,
    srcSet: '/responsive/pump-service-600.jpg 600w, /responsive/pump-service-1080.jpg 1080w',
    defaultSizes: '(max-width: 680px) 92vw, (max-width: 1100px) 46vw, 560px',
  },
  '/images/water-testing.jpg': {
    width: 1200,
    height: 896,
    srcSet: '/responsive/water-testing-600.jpg 600w, /responsive/water-testing-1080.jpg 1080w',
    defaultSizes: '(max-width: 680px) 92vw, (max-width: 1100px) 46vw, 560px',
  },
  '/images/well-drilling-rig-site.jpg': {
    width: 1600,
    height: 1000,
    srcSet:
      '/responsive/well-drilling-rig-site-760.jpg 760w, /responsive/well-drilling-rig-site-1280.jpg 1280w',
    defaultSizes: '(max-width: 680px) 92vw, (max-width: 1100px) 48vw, 680px',
  },
  '/images/resources-crew-field.jpg': {
    width: 1600,
    height: 1067,
    srcSet:
      '/responsive/resources-crew-field-720.jpg 720w, /responsive/resources-crew-field-1200.jpg 1200w',
    defaultSizes: '(max-width: 680px) 92vw, (max-width: 1100px) 48vw, 640px',
  },
  '/images/history-original-truck.jpg': {
    width: 730,
    height: 1024,
  },
  '/images/history-pats-peak-logo.png': {
    width: 250,
    height: 212,
  },
  '/contoocook-work.jpg': {
    width: 382,
    height: 510,
  },
  '/usa-nh.png': {
    width: 456,
    height: 900,
  },
  'https://static.wixstatic.com/media/4477a2_ff049ec7828c447bb9862742597f800e~mv2_d_4951_3300_s_4_2.jpg/v1/fill/w_1600,h_1000,al_c,q_90/4477a2_ff049ec7828c447bb9862742597f800e~mv2_d_4951_3300_s_4_2.jpg':
    {
      width: 1600,
      height: 1000,
    },
};

/**
 * Renders an image with intrinsic dimensions, priority hints, and responsive
 * variant sources while preserving the original `src` fallback intact.
 */
export default function ResponsiveImage({
  src,
  alt,
  sizes,
  width,
  height,
  decoding = 'async',
  fetchPriority,
  ...rest
}) {
  const meta = IMAGE_METADATA[src];
  const resolvedWidth = width ?? meta?.width;
  const resolvedHeight = height ?? meta?.height;
  const resolvedSizes = sizes ?? meta?.defaultSizes;

  if (meta?.usePicture && meta.srcSet) {
    return (
      <picture style={{ display: 'contents' }}>
        <source srcSet={meta.srcSet} sizes={resolvedSizes} type={meta.type} />
        <img
          src={src}
          alt={alt}
          width={resolvedWidth}
          height={resolvedHeight}
          decoding={decoding}
          fetchPriority={fetchPriority}
          {...rest}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      srcSet={meta?.srcSet}
      sizes={meta?.srcSet ? resolvedSizes : undefined}
      width={resolvedWidth}
      height={resolvedHeight}
      decoding={decoding}
      fetchPriority={fetchPriority}
      {...rest}
    />
  );
}
