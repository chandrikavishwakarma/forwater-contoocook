import { Component, Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  Droplets,
  Filter,
  Gauge,
  Layers,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const RigViewer3D = lazy(() => import('./RigViewer3D'));

const MODEL_OPTIONS = [
  { id: 'rig', label: 'Drilling Rig', icon: Layers },
  { id: 'water', label: 'Water', icon: Droplets },
  { id: 'pump', label: 'Water Pump', icon: Gauge },
  { id: 'filtration', label: 'Water Filtration', icon: Filter },
];

const COLOR_PRESETS = [
  { id: 'original', name: 'Original', hex: null, swatch: '#D85A17', accent: '#E08C14' },
  { id: 'forest-green', name: 'Forest Green', hex: '#24493A' },
  { id: 'midnight-navy', name: 'Midnight Navy', hex: '#0B192C' },
  { id: 'industrial-red', name: 'Industrial Red', hex: '#9E2A2B' },
  { id: 'graphite-black', name: 'Graphite Black', hex: '#23272D' },
  { id: 'warm-white', name: 'Warm White', hex: '#F8F7F4' },
];

class ViewerErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rig-viewer-fallback" role="status">
          <p>Interactive 3D view is unavailable in this browser environment.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function RigLoadingFallback() {
  return (
    <div className="rig-viewer-loading" role="status" aria-live="polite">
      <span className="rig-loading-ring" aria-hidden="true" />
      <span>Preparing 3D Experience...</span>
    </div>
  );
}

export default function RigShowcaseSection() {
  const [activeModel, setActiveModel] = useState('rig');
  const [selectedPreset, setSelectedPreset] = useState('original');
  const [customColor, setCustomColor] = useState('#0B192C');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomSignal, setZoomSignal] = useState({ delta: 0, tick: 0 });
  const [resetSignal, setResetSignal] = useState(0);
  const [shouldLoadViewer, setShouldLoadViewer] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [viewerError, setViewerError] = useState(false);
  const { ref: sectionRef, revealClass } = useRevealOnScroll({ threshold: 0.04 });

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof window === 'undefined') return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadViewer(true);
      setIsInView(true);
      return undefined;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadViewer(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '500px 0px', threshold: 0 }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsInView(visible);
      },
      { rootMargin: '150px 0px', threshold: 0 }
    );

    preloadObserver.observe(node);
    activeObserver.observe(node);

    return () => {
      preloadObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [sectionRef]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setAutoRotate(false);
      }
    };
    syncMotion();
    mq.addEventListener?.('change', syncMotion);
    return () => mq.removeEventListener?.('change', syncMotion);
  }, []);

  const activeModelOption =
    MODEL_OPTIONS.find((model) => model.id === activeModel) || MODEL_OPTIONS[0];
  const activePresetObj = COLOR_PRESETS.find((preset) => preset.id === selectedPreset);
  const activeColorHex = selectedPreset === 'custom' ? customColor : (activePresetObj?.hex ?? null);
  const activeColorLabel =
    selectedPreset === 'custom' ? `Custom (${customColor.toUpperCase()})` : activePresetObj?.name;

  const handleUserInteract = useCallback(() => {
    setAutoRotate(false);
  }, []);

  const handleModelLoaded = useCallback(() => {
    setModelLoaded(true);
  }, []);

  const handleSelectModel = (modelId) => {
    if (modelId === activeModel) return;
    setViewerError(false);
    setModelLoaded(false);
    setActiveModel(modelId);
    if (!reducedMotion) {
      setAutoRotate(true);
    }
  };

  const handleZoom = (delta) => {
    setAutoRotate(false);
    setZoomSignal((prev) => ({ delta, tick: prev.tick + 1 }));
  };

  const handleResetView = () => {
    setResetSignal((prev) => prev + 1);
    if (!reducedMotion) {
      setAutoRotate(true);
    }
  };

  const handleCustomColorChange = (event) => {
    setCustomColor(event.target.value);
    setSelectedPreset('custom');
  };

  return (
    <section ref={sectionRef} className={['rig-showcase', 'section-pad', revealClass].filter(Boolean).join(' ')} aria-labelledby="rig-showcase-heading">
      <div className="rig-showcase-grid">
        <div className="rig-showcase-copy">
          <span className="eyebrow">ENGINEERED FOR THE GROUND BENEATH US</span>
          <h2 id="rig-showcase-heading" className="rig-showcase-title">
            Built to Reach Deeper.
          </h2>
          <p className="rig-showcase-desc">
            Behind every dependable water source is the strength of reliable equipment and
            generations of experience. Explore the drilling rig that helps us deliver dependable
            water solutions throughout New Hampshire.
          </p>
          <p className="rig-showcase-pillars">Precision. Performance. Reliability.</p>

          <div className="rig-model-panel">
            <div className="rig-color-header">
              <span className="rig-color-label">Select 3D Model</span>
              <span className="rig-color-active">{activeModelOption.label}</span>
            </div>

            <div className="rig-model-buttons" role="group" aria-label="Select 3D model">
              {MODEL_OPTIONS.map((model) => {
                const Icon = model.icon;
                const isSelected = activeModel === model.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    aria-pressed={isSelected}
                    className={isSelected ? 'rig-model-btn active' : 'rig-model-btn'}
                    onClick={() => handleSelectModel(model.id)}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{model.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeModel === 'rig' && (
            <div className="rig-color-panel">
              <div className="rig-color-header">
                <span className="rig-color-label">Rig Finish</span>
                <span className="rig-color-active">{activeColorLabel}</span>
              </div>

              <div className="rig-swatches" role="radiogroup" aria-label="Drilling rig paint colour">
                {COLOR_PRESETS.map((preset) => {
                  const isSelected = selectedPreset === preset.id;
                  const swatchStyle = preset.accent
                    ? {
                        background: `linear-gradient(135deg, ${preset.swatch} 55%, ${preset.accent} 55%)`,
                      }
                    : { backgroundColor: preset.swatch };

                  return (
                    <button
                      key={preset.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={preset.name}
                      title={preset.name}
                      className={isSelected ? 'rig-swatch active' : 'rig-swatch'}
                      style={swatchStyle}
                      onClick={() => setSelectedPreset(preset.id)}
                    />
                  );
                })}

                <label
                  className={
                    selectedPreset === 'custom'
                      ? 'rig-swatch rig-swatch-custom active'
                      : 'rig-swatch rig-swatch-custom'
                  }
                  title="Custom colour"
                >
                  <span
                    className="rig-swatch-custom-dot"
                    style={{ backgroundColor: customColor }}
                    aria-hidden="true"
                  />
                  <input
                    type="color"
                    value={customColor}
                    onChange={handleCustomColorChange}
                    aria-label="Choose custom drilling rig colour"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        <div className="rig-viewer-wrap">
          <div className="rig-viewer-canvas">
            {!modelLoaded && !viewerError && <RigLoadingFallback />}
            {shouldLoadViewer && (
              <ViewerErrorBoundary
                resetKey={activeModel}
                onError={() => setViewerError(true)}
              >
                <Suspense fallback={null}>
                  <RigViewer3D
                    activeModel={activeModel}
                    selectedColor={activeModel === 'rig' ? activeColorHex : null}
                    autoRotate={autoRotate}
                    inView={isInView}
                    onUserInteract={handleUserInteract}
                    zoomSignal={zoomSignal}
                    resetSignal={resetSignal}
                    reducedMotion={reducedMotion}
                    onLoaded={handleModelLoaded}
                  />
                </Suspense>
              </ViewerErrorBoundary>
            )}
          </div>

          <div className="rig-viewer-toolbar">
            <span className="rig-viewer-hint">Drag to rotate Â· Scroll to zoom</span>
            <div className="rig-viewer-actions">
              <button
                type="button"
                className="rig-ctrl-btn"
                onClick={() => handleZoom(-1)}
                aria-label="Zoom in on 3D model"
                title="Zoom in"
              >
                <ZoomIn size={15} />
              </button>
              <button
                type="button"
                className="rig-ctrl-btn"
                onClick={() => handleZoom(1)}
                aria-label="Zoom out from 3D model"
                title="Zoom out"
              >
                <ZoomOut size={15} />
              </button>
              <button
                type="button"
                className={autoRotate ? 'rig-ctrl-btn active' : 'rig-ctrl-btn'}
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-pressed={autoRotate}
                aria-label={autoRotate ? 'Pause auto-rotation' : 'Enable auto-rotation'}
                title={autoRotate ? 'Pause auto-rotate' : 'Auto-rotate'}
              >
                {autoRotate ? <Pause size={14} /> : <Play size={14} />}
                <span>Auto-Rotate</span>
              </button>
              <button
                type="button"
                className="rig-ctrl-btn"
                onClick={handleResetView}
                aria-label="Reset 3D camera view"
                title="Reset View"
              >
                <RotateCcw size={14} />
                <span>Reset View</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
