# ForWater Website — Technical Smoothness, Animation & Performance Audit

**Audit Scope:** Full codebase, assets, animations, responsiveness, React performance, and accessibility audit (inspection-only; zero source code or assets modified).  
**Project Root:** `c:\Users\hp\Downloads\forwater-contoocook\forwater-contoocook`  
**Build Baseline Inspected (`npm run build` output in `dist/assets/`):**
- CSS bundle: `index-Ba9A4Dq0.css` (`94.36 KB`)
- Main JS bundle: `index-DNx5yGMz.js` (`354.86 KB`)
- 3D Viewer chunk: `RigViewer3D-C4309cXZ.js` (`1,059.62 KB`)

---

## 1. Existing Project Architecture

### Technology Stack
Noticeably, despite the brief referencing Tailwind CSS, **Tailwind CSS is not installed or configured** in this repository. The application uses vanilla CSS in a single global stylesheet alongside React 19 / Vite:

- **Framework & Router:** `react` (`latest`), `react-dom` (`latest`), `react-router-dom` (`latest`), bundled with `vite` (`latest`) and `@vitejs/plugin-react` (`package.json`).
- **3D Rendering:** `@react-three/fiber` (`^9.8.2`), `@react-three/drei` (`^10.7.9`), `three` (`^0.187.0`).
- **Icons:** `lucide-react` (`^0.468.0`).
- **Animation Libraries:** None (no Framer Motion, GSAP, AOS, or Lenis). All motion uses CSS `@keyframes` / transitions, one custom `IntersectionObserver` hook (`src/hooks/useRevealOnScroll.js`), `requestAnimationFrame`, and Three.js `useFrame`.
- **Styling:** Single monolithic CSS file `src/styles/global.css` (`5,678` lines).

### Entry Points & Routing
- `index.html`: Loads Google Fonts (`Cormorant Garamond`, `DM Sans`) and sets favicon to `/Gemini_Generated_Image_1t2ui01t2ui01t2u.png`.
- `src/main.jsx`: Mounts `<App />` and imports `./styles/global.css`.
- `src/App.jsx`: `<BrowserRouter>` wrapping `<Layout />` with routes:
  - `/` → `src/pages/Home.jsx`
  - `/services` → `src/pages/Services.jsx`
  - `/history` → `src/pages/History.jsx`
  - `/resources` → `src/pages/Resources.jsx`
  - `/open-position` → `src/pages/OpenPosition.jsx`
  - `/contact` → `src/pages/Contact.jsx`
  - `*` → `Home` fallback
- `src/components/Layout.jsx`: Renders `<Header />`, `<main><Outlet /></main>`, `<Footer />`, and `<BackToTop />`.
- **Unused / Legacy Components Present in `src/components/`:** `FeatureBand.jsx`, `PageIntro.jsx`, and `ResourceCard.jsx` have zero import references in active pages/routes (`src/pages/Home.jsx` also imports `CtaStrip` without rendering it).

---

## 2. Complete List of Animation-Related Files

| File | Role in Motion / Smoothness |
| --- | --- |
| `src/hooks/useRevealOnScroll.js` | Custom `IntersectionObserver` scroll-reveal hook returning `{ ref, revealClass, isVisible, revealEnabled }` |
| `src/styles/global.css` | All `@keyframes` (`heroFadeUp`, `heroFrameReveal`, `heroInsetReveal`, `heroBadgeReveal`, `heroSlowZoom`, `rigSpin`, `galleryFadeIn`, `testimonialFade`), CSS reveal transitions (`.is-reveal-ready` / `.is-visible`), hover states, responsive rules, and `@media (prefers-reduced-motion: reduce)` |
| `src/components/Header.jsx` | Sticky scroll listener (`requestAnimationFrame` + `{ passive: true }`, threshold `16px`) toggling `.scrolled` glass blur + mobile drawer toggle |
| `src/components/Navbar.jsx` | Desktop hover/click dropdown (`Know More`), keyboard `ArrowDown` / `Escape` handling, outside-click dismissal |
| `src/components/BackToTop.jsx` | Global `requestAnimationFrame` passive scroll listener (threshold `360px`) + `window.scrollTo` (`smooth` / `auto`) |
| `src/components/Hero.jsx` | Above-the-fold hero with CSS entry reveals (`heroFadeUp`, `heroFrameReveal`, `heroInsetReveal`), `HeritageBadge`, and infinite `heroSlowZoom` |
| `src/components/HeritageBadge.jsx` | SVG badge with `heroBadgeReveal` entry animation and hover scale/tilt rule |
| `src/components/HeritageShowcaseSection.jsx` | `useRevealOnScroll` section with image `clip-path` + `scale` reveal and staggered benefit list |
| `src/components/StatsBand.jsx` | `useRevealOnScroll` + `requestAnimationFrame` cubic-eased number counter (`1050ms`) |
| `src/components/RigShowcaseSection.jsx` | Lazy loads `RigViewer3D` via `Suspense`, manages 3D model switching, presets, zoom/reset signals, and reduced-motion sync |
| `src/components/RigViewer3D.jsx` | R3F `<Canvas>`, `useGLTF.preload`, `ModelStage` entrance easing, `CameraRig` lerp transitions, `OrbitControls` auto-rotate + damping |
| `src/components/EquipmentModels3D.jsx` | Procedural Three.js models; `WaterSculptureModel` runs continuous sinusoidal motion in `useFrame` |
| `src/components/ServiceGallery.jsx` | `useRevealOnScroll` with staggered `clip-path` image reveals, hover lift/zoom, and `galleryFadeIn` tab filter animation |
| `src/components/TestimonialsSection.jsx` | `useRevealOnScroll` + `key={current.id}` `testimonialFade` slide transition |
| `src/components/ProudMembers.jsx` | `useRevealOnScroll` staggered logo entrance + hover opacity/scale |
| `src/components/CtaStrip.jsx` | `useRevealOnScroll` entrance transition |
| `src/components/QuoteSection.jsx` | `useRevealOnScroll` entrance transition |
| `src/components/Footer.jsx` | CSS hover color & arrow translation transitions |
| `src/components/Button.jsx` | CSS `.button:hover` `translateY(-2px)` + color transition |
| `src/pages/Services.jsx` | `ServiceSectionBand` (`useRevealOnScroll`), CSS hero animations, hash scroll `scrollIntoView({ behavior: 'smooth' })`, index card hover |
| `src/pages/History.jsx` | `HistoryBand` (`useRevealOnScroll`), CSS hero animations, staggered card hover/reveals |
| `src/pages/Resources.jsx` | `ResourceBand` (`useRevealOnScroll`), CSS hero animations, FAQ accordion `testimonialFade` animation, guide card hover |
| `src/pages/OpenPosition.jsx` | `CareersBand` (`useRevealOnScroll`), CSS hero animations, staggered nature/area card reveals + hover |
| `src/pages/Contact.jsx` | `ContactBand` (`useRevealOnScroll`), CSS hero animations, form validation feedback + `setTimeout` mailto flow |

---

## 3. Existing Animation Implementation Summary

### A. Scroll-Triggered Reveal System (`useRevealOnScroll.js`)
- Every scroll-revealed block attaches `ref` from `useRevealOnScroll({ threshold, rootMargin })` and receives `.is-reveal-ready` + `.is-visible` when intersecting (`observer.disconnect()` after first reveal, so reveals do **not** re-trigger repeatedly on scroll up/down).
- **Confirmed flaw in `src/hooks/useRevealOnScroll.js:12-33`:** Initial state starts at `{ enabled: false, visible: true }` (`opacity: 1`). On mount (`useEffect`), if an element is already visible (`rect.top < window.innerHeight * 0.94`), it sets `{ enabled: true, visible: false }` (`opacity: 0`) and flips to `visible: true` on the next `requestAnimationFrame`. That two-state transition causes a **1-frame flash of invisible content (FOIC)** / opacity blink on mount.

### B. Keyframe & CSS Transitions (`global.css`)
- **Initial Hero Entry:** All 6 route heroes animate eyebrow, `h1`, `<p>`, CTA group (`heroFadeUp`), and media frame (`heroFrameReveal`) using `opacity: 0` initial state + `0.02s–0.46s` delays.
- **Continuous Background / Idle Motion:**
  - `.hero-frame-img`: `@keyframes heroSlowZoom 20s ease-in-out infinite alternate` (`scale(1)` ↔ `scale(1.045)` with `will-change: transform`).
  - `.rig-loading-ring`: `@keyframes rigSpin 0.9s linear infinite` (hidden once `modelLoaded === true`).
- **Header & Navigation:**
  - `Header.jsx`: `requestAnimationFrame`-throttled passive `scroll` listener toggles `.scrolled` (`> 16px`), transitioning transparent header to translucent `backdrop-filter: blur(12px) saturate(150%)`.
  - `Navbar.jsx`: Smooth hover underline `scaleX(0 → 1)` (`desktop >= 681px`), `Know More` dropdown opacity/translateY/visibility transition (`0.2s`).
  - Mobile menu (`<= 680px`): Instant `display: none` ↔ `display: flex` toggle with `backdrop-filter: blur(14px) saturate(160%)` and no close animation or Escape key handler.
- **3D Scene (`RigViewer3D.jsx` / `EquipmentModels3D.jsx`):**
  - `ModelStage`: `scale(0.92 → 1)` + `y(-0.14 → 0)` cubic ease-out on model switch.
  - `CameraRig`: `lerp` camera/target transitions on model switch or `Reset View`.
  - `OrbitControls`: `autoRotate` (`0.75`), `enableDamping` (`0.07`).
  - `WaterSculptureModel`: Sinusoidal droplet/satellite float + crown pulse in `useFrame` (pauses when `reducedMotion` is true).
- **Back to Top (`BackToTop.jsx`):** Fixed bottom-right circular button (`z-index: 40`), appears smoothly above `360px` via passive `rAF` scroll listener, scrolls smoothly to `top: 0` (or instant under `prefers-reduced-motion`).

---

## 4. Page-by-Page Animation Audit

| Route | Component | Animations Active | Observed Issues / Notes |
| --- | --- | --- | --- |
| `/` (`Home.jsx`) | `Hero`, `HeritageShowcaseSection`, `StatsBand`, `RigShowcaseSection`, `ServiceCard` rows, `ServiceGallery`, `TestimonialsSection`, `ProudMembers` | Hero entry + infinite slow zoom; image `clip-path`; number counter; WebGL 3D scene; card stagger + `clip-path`; testimonial fade; member stagger | **Heavy initial load:** 6.2 MB hero PNG + eager 1.06 MB 3D bundle + 417 KB GLB download even before user scrolls below Hero. Double nested animation on `HeritageShowcaseSection`. `StatsBand` flashes `1936 → 1900` before counting. `HeritageBadge` hover blocked by `animation-fill-mode: both`. `gallery-card` unhover lags by stagger delay. |
| `/services` (`Services.jsx`) | `.services-hero`, `ServiceSectionBand` × 5 (`overview`, 4 chapters), `CtaStrip` | Hero `heroFadeUp` / `heroFrameReveal`; scroll-reveal on 5 sections + index card hover | Large `threshold: 0.12` on tall chapters (`.service-chapter`) delays reveal on mobile when section is `> 1000px` tall. Hash jump triggers `scrollIntoView({ behavior: 'smooth' })` competing with CSS reveal `y` shifts. |
| `/history` (`History.jsx`) | `.history-hero`, `HistoryBand` × 5, `QuoteSection`, `CtaStrip` | Hero entry + 5 scroll bands + staggered `.history-program-card` reveals | Heavy unoptimized PNG portraits (`/contoocook-owner.png` 6.8 MB, `/contoocook-vice.png` 7.3 MB) decode during scroll reveal (`loading="lazy"` without `decoding="async"` or dimensions). Missing scroll-to-top when navigating from footer links. |
| `/resources` (`Resources.jsx`) | `.resources-hero`, `ResourceBand` × 4, FAQ accordions, `QuoteSection`, `CtaStrip` | Hero entry + 4 scroll bands + `testimonialFade` on opened FAQ answer | `.resources-guide-card` shares pattern of `.not(:hover)` stagger delay override; FAQ answer opens cleanly (`testimonialFade`), closes abruptly (DOM removal without collapse transition). |
| `/open-position` (`OpenPosition.jsx`) | `.careers-hero`, `CareersBand` × 6, `CtaStrip` | Hero entry + 6 scroll bands + staggered `.careers-nature-card` / `.careers-area-card` | Noticeable stagger delay (`calc(0.08s + var(--stagger) * 0.07s)`) + `:not(:hover)` delay pattern on unhover; tall two-column `.careers-guidance` band with `threshold: 0.12` can reveal late on narrow mobile screens. |
| `/contact` (`Contact.jsx`) | `.contact-hero`, `ContactBand` × 3, form validation & `setTimeout`, `CtaStrip` | Hero entry + 3 scroll bands + hover transitions | `window.setTimeout(..., 250)` lacks unmount cleanup; clicking footer `24/7 No-Water Service` / `Contact` without global scroll-reset lands scrolled partway down if prior page was scrolled. |
| All Routes (`Layout.jsx`) | `Header`, `Navbar`, `Footer`, `BackToTop` | Sticky glass header; desktop dropdown; back-to-top scroll reveal | No global `scrollTo(0, 0)` on `pathname` change (except hash routes), causing abrupt mid-page landings when navigating via footer links. |

---

## 5. Image & Asset Loading Audit

### Complete `public/` Asset Inventory (Measured on Disk)

| Asset Path | File Size | Pixel Dimensions | Used In | Audit Findings |
| --- | --- | --- | --- | --- |
| `public/contoocook-vice.png` | **7,333.9 KB (7.3 MB)** | `1880×2272` | `History.jsx` | **Critical:** Massive PNG photograph; should be compressed WebP/JPEG (`< 250 KB`). |
| `public/contoocook-owner.png` | **6,844.7 KB (6.8 MB)** | `1792×2390` | `History.jsx` | **Critical:** Massive PNG photograph; slows decode during scroll reveal. |
| `public/Gemini_Generated_Image_nm8gh5nm8gh5nm8g.png` | **6,214.0 KB (6.2 MB)** | `2726×1536` | `Hero.jsx` | **Critical:** Largest Contentful Paint (LCP) above-the-fold hero photo is 6.2 MB uncompressed PNG with no `width`/`height`, no `fetchPriority="high"`, no `decoding`. |
| `public/images/history-first-job.jpg` | **1,079.4 KB (1.1 MB)** | `2134×1376` | `History.jsx` | Oversized archival JPEG (`~1.1 MB`). |
| `public/Gemini_Generated_Image_1t2ui01t2ui01t2u.png` | **1,054.9 KB (1.05 MB)** | `1200×896` | `Header.jsx`, `index.html` favicon | **High:** Loaded on **every single route** inside sticky header at ~48–60px rendered height (`20×` oversized). |
| `public/images/hydrofracking.jpg` | **998.5 KB** | `1200×896` | `Services.jsx`, `OpenPosition.jsx`, `ServiceGallery` (`site.js`) | Heavy uncompressed JPEG (`~1 MB`). |
| `public/images/nh-service-area.png` | `885.6 KB` | `900×700` | Unused in active JSX (replaced by `usa-nh.png`) | Orphaned large PNG in `public/images/`. |
| `public/images/pump-service.jpg` | **805.5 KB** | `1200×896` | `Services.jsx`, `Resources.jsx`, `OpenPosition.jsx`, `ServiceGallery` | Heavy JPEG (`~805 KB`). |
| `public/images/water-testing.jpg` | **729.3 KB** | `1200×896` | `Services.jsx`, `Resources.jsx`, `ServiceGallery` | Heavy JPEG (`~729 KB`). |
| `public/land-drilling-rig.glb` | `417.4 KB` | N/A (3D GLB) | `RigViewer3D.jsx` | Eagerly preloaded on Home initial mount despite below-the-fold placement. |
| `public/images/well-drilling-rig-site.jpg` | `416.3 KB` | `1600×1000` | `Services.jsx` hero | Above-the-fold on `/services`; lacks `fetchPriority="high"` / `width`/`height`. |
| `public/handpump2.jpg` | `335.5 KB` | `1200×1600` | `HeritageShowcaseSection.jsx` | Decent size, missing `width`/`height` & `decoding="async"`. |
| `public/images/history-vintage-chevy-rig.jpg` | `262.8 KB` | `1493×590` | `History.jsx` hero | Above-the-fold on `/history`. |
| `public/images/resources-crew-field.jpg` | `170.2 KB` | `1600×1067` | `Resources.jsx`, `OpenPosition.jsx`, `Contact.jsx` | Well-sized JPEG; lacks `width`/`height`. |
| `public/images/history-original-truck.jpg` | `147.6 KB` | `730×1024` | `History.jsx` | Good size. |
| `public/contoocook-work.jpg` | `100.0 KB` | `382×510` | `Services.jsx`, `OpenPosition.jsx` | Good size; note CSS `.service-chapter-frame.portrait` scales `382×510` up slightly on desktop (`max-width: 470px`). |
| `public/images/history-pats-peak-logo.png` | `27.7 KB` | `250×212` | `History.jsx` | Clean size. |
| `public/service-icon-*.png` (×4) | `9.8–17.4 KB` | `84×84` to `118×54` | `ProudMembers.jsx` | Clean size (`decoding="async"` + `loading="lazy"` present). |
| `public/usa-nh.png` | `9.4 KB` | `456×900` | `ServiceAreaMap.jsx` | Clean size, exact aspect lock. |

### Key Asset Loading Observations
- **Zero HTML `width` / `height` attributes** on any `<img>` across the entire app (explicit layout stability depends solely on CSS `aspect-ratio`, and images without CSS `aspect-ratio` like `Header.jsx` `.brand-logo` rely on load completion to reserve width).
- **External Wix URLs remain** in `src/data/site.js:7,10` (`photos.hero` unreferenced, `photos.truck` referenced by unused `FeatureBand.jsx`), plus `photos.hero` in `serviceGallery[0].image` (`src/data/site.js:26`)! Look closely: **`ServiceGallery.jsx` on the Homepage pulls `serviceGallery[0].image`, which points to `https://static.wixstatic.com/media/4477a2_...` (external Wix CDN) instead of local `/images/well-drilling-rig-site.jpg`**, adding an external DNS/TLS round-trip!
- **Above-the-fold prioritization:** None of the 6 route hero `<img>` elements use `fetchPriority="high"` or `<link rel="preload">` (while `/land-drilling-rig.glb` IS eagerly preloaded via `useGLTF.preload` at module level).

---

## 6. React Performance Findings

1. **`RigShowcaseSection` & `RigViewer3D` Eager Offscreen Load (`src/components/RigShowcaseSection.jsx:87-89`, `RigViewer3D.jsx:378`):**
   - `useEffect(() => { setIsClient(true); }, [])` mounts `<RigViewer3D>` immediately upon visiting `/`, bypassing viewport proximity and downloading the **`1,059.62 KB`** Three.js bundle + `417.4 KB` GLB while competing directly with the `6.2 MB` hero image.
2. **Continuous GPU Shadow & Shader Rendering in `RigViewer3D` / `EquipmentModels3D` (`RigViewer3D.jsx:354`, `EquipmentModels3D.jsx:120`):**
   - `<ContactShadows>` has no `frames={1}` prop, causing R3F/Drei to render and blur a shadow pass every frame when `<Canvas>` is mounted (`frameloop="always"`).
   - `WaterSculptureModel` uses `transmission: 0.92` (`MeshPhysicalMaterial`), triggering an extra full-scene multi-sample transmission render buffer every frame, and `useFrame` runs continuously even when the 3D section is scrolled out of view.
3. **Per-Frame React Re-renders & Backward Counter Jump (`src/components/StatsBand.jsx:16, 42-52`):**
   - `counts` initializes to target values (`1936`, `7`, `90`, `3`), then resets backwards (`setCounts([1900, 0, 0, 0])`) inside `useEffect` and calls `setCounts` on every animation frame for `1050ms` (~63 full component tree renders). Direct DOM `textContent` updates via element refs would animate at zero React render overhead.
4. **Two-Render Flash on Scroll Reveal (`src/hooks/useRevealOnScroll.js:12-33`):**
   - Double state flip (`{ enabled: false, visible: true }` → `{ enabled: true, visible: false }` → rAF `{ enabled: true, visible: true }`) causes unnecessary extra commits and opacity blink on initial paint.
5. **Uncleaned `setTimeout` (`src/pages/Contact.jsx:113-116`):**
   - Form submission uses `window.setTimeout(..., 250)` without storing/clearing timer ID on unmount.
6. **Duplicated `*Band` Wrappers & Dead Imports:**
   - `ServiceSectionBand`, `HistoryBand`, `ResourceBand`, and `CareersBand` repeat the exact same `useRevealOnScroll` wrapper across four pages; `Home.jsx:14` imports unused `CtaStrip`.

---

## 7. Responsive Behavior Findings

1. **Tall Sections Delayed on Mobile (`useRevealOnScroll` Threshold):**
   - On viewports `<= 680px`, stacked 2-column bands (e.g., `.service-chapter`, `.careers-guidance`, `.service-gallery`) grow above `1,000px–1,400px` in height. With `threshold: 0.12–0.16` + `rootMargin: '0px 0px -36px 0px'`, the visitor must scroll `150–250px` past the top edge before the heading fades in, creating sluggish mobile appearance.
2. **Sticky / Laggy Unhover on Touch & Desktop Cards:**
   - On `.gallery-card` (`global.css:5493`), `.careers-nature-card` (`4394`), `.careers-area-card` (`4394`), and `.resources-guide-card` (`3388`), `.is-reveal-ready` sets staggered `transition-delay` on all properties or `transform` (`0.08s–0.38s`). Hover rules override `transition-delay: 0s`, so moving away (`:not(:hover)`) restores the stagger delay on unhover/touch-tap release. Also hover lift styles are not scoped inside `@media (hover: hover) and (pointer: fine)` except on `.heritage-badge`? Wait: check `.heritage-badge` (`371`) — `.heritage-badge:hover` is NOT scoped to hover devices either, so mobile taps can trigger sticky hover!
3. **Abrupt Mobile Drawer Toggle (`global.css:4601-4620`):**
   - Mobile `.nav` switches via `display: none` → `display: flex` with no transition, has an expensive `backdrop-filter: blur(14px) saturate(160%)` over full viewport width, and provides no `Escape` key handler or outside-click backdrop close.
4. **No Scroll Reset on Client-Side Route Navigation:**
   - Navigating from `Footer` / `CtaStrip` to another route does not scroll `window` back to `0` (`App.jsx`), leaving users stranded mid-page or at the bottom on mobile and desktop.

---

## 8. Accessibility Findings

1. **`prefers-reduced-motion` Support (Mostly Good, One Subtle Gap):**
   - `global.css:5653-5678` disables CSS animations, transitions, and `scroll-behavior` cleanly, `useRevealOnScroll.js:18-22` skips hiding elements, `StatsBand.jsx:24-30` jumps straight to final numbers, `BackToTop.jsx:35-42` forces `behavior: 'auto'`, and `RigShowcaseSection.jsx:91-103` disables `autoRotate` + eases cleanly.
   - **Minor gap:** Under `prefers-reduced-motion: reduce`, CSS rule `animation: none !important;` prevents `heroFadeUp` / `heroBadgeReveal` from running, AND `transform: none !important;` on `.hero-frame-img` / `.heritage-badge` prevents slow zoom; however, `.hero-inset` (`heroInsetReveal`) and `.heritage-badge` lose their intended subtle resting rotation (`-2.2deg` / `11deg`) only inside `@media (prefers-reduced-motion: reduce)` (`transform: none !important;` on `.is-reveal-ready *`), which is benign visually, whereas **WebGL `<Canvas>` in `RigViewer3D.jsx` still allocates a WebGL context and runs `<OrbitControls>` / `<ContactShadows>` frames when `reducedMotion` is true**.
2. **Keyboard Accessibility & Focus States:**
   - Global `:focus-visible` (`global.css:64-67`) and component-level `:focus-visible` outlines (`outline: 2px solid var(--color-champagne-gold)`) are consistently preserved across links, tabs, buttons, swatches, and `BackToTop`.
   - `Navbar.jsx` supports `ArrowDown` and `Escape` on desktop dropdown; however, **mobile `Header.jsx` hamburger menu (`menu-toggle`) does not close on `Escape` or focus trap**.
   - `BackToTop.jsx` properly manages `aria-hidden={!visible}` and `tabIndex={visible ? 0 : -1}` so invisible button state is unreachable via keyboard Tab.
3. **Hero Text Delay vs Immediate Visibility:**
   - Hero headlines across all 6 pages (`global.css:1918, 2574, 3008, 3472, 3922, 5257`) start at `opacity: 0` with delays up to `0.42s`, briefly hiding primary H1/CTA content on page navigation.

---

## 9. Identified Bugs & Root Causes

| ID | Severity | Type | Affected Component / Page | Exact File Path | Cause | Recommended Solution |
| --- | --- | --- | --- | --- | --- | --- |
| **B-01** | **Critical** | Confirmed Bug | Homepage Hero & Header Logo (`All Routes`), History Portraits | `public/Gemini_Generated_Image_nm8gh5nm8gh5nm8g.png`, `public/contoocook-owner.png`, `public/contoocook-vice.png`, `public/Gemini_Generated_Image_1t2ui01t2ui01t2u.png` | Uncompressed multi-megabyte PNGs (`6.2 MB`, `6.8 MB`, `7.3 MB`, `1.05 MB`) served directly from `public/` without resizing or modern formats. | Convert/compress photos to optimized WebP/AVIF (with responsive `srcset`/JPEG fallback) targeting `< 180 KB` hero and `< 20 KB` header logo. |
| **B-02** | **High** | Confirmed Bug | Homepage 3D Section (`RigShowcaseSection` + `RigViewer3D`) | `src/components/RigShowcaseSection.jsx#L87-L89`, `src/components/RigViewer3D.jsx#L354,L378` | `setIsClient(true)` fires immediately on initial mount instead of waiting until near-viewport entry; `useGLTF.preload` fetches `.glb` eagerly; `<ContactShadows>` lacks `frames={1}`. | Lazy-mount `<RigViewer3D>` via `IntersectionObserver` (`rootMargin: '400px'`), remove module-level `useGLTF.preload`, add `frames={1}` to `ContactShadows`, and pause rendering when offscreen (`frameloop={inView ? 'always' : 'demand'}`). |
| **B-03** | **High** | Confirmed Bug | All Reveal Sections (`Home`, `Services`, `History`, `Resources`, `OpenPosition`, `Contact`) | `src/hooks/useRevealOnScroll.js#L12-L33` | State initializes `{ enabled: false, visible: true }`, then switches to `{ enabled: true, visible: false }` on mount, causing a 1-frame flash of invisible content (`opacity: 1 → 0 → 1`) for elements in view. | Only apply `.is-reveal-ready` if the element is genuinely below the fold on mount, or keep above-the-fold sections visible immediately without two-step toggle. |
| **B-04** | **High** | Confirmed Bug | Hero Badge Hover (`HeritageBadge`) | `src/styles/global.css#L358-L374,L5234-L5244,L5287` | `.heritage-badge` uses `animation: heroBadgeReveal ... both;`. `forwards` fill locks `transform: rotate(11deg) scale(1)`, overriding `.heritage-badge:hover { transform: rotate(2deg) scale(1.04); }`. | Switch animation fill-mode to `backwards` (removing `forwards` lock) or isolate hover scale onto an inner wrapper element. |
| **B-05** | **High** | Confirmed Bug | Multi-Page Navigation (`App` / `Layout`) | `src/App.jsx`, `src/components/Layout.jsx` | No scroll-to-top handler on `pathname` change (when `hash` is empty), so clicking footer/CTA links drops visitors mid-page or at the bottom of the next route. | Add a `ScrollManager` in `Layout`/`App` using `useLocation()` that scrolls to `(0, 0)` immediately (`behavior: 'auto'`) on route path change without hash. |
| **B-06** | **Medium** | Confirmed Bug | Homepage `StatsBand` Counter | `src/components/StatsBand.jsx#L16,L42-L52` | Initializes state to `1936 / 7 / 90 / 3`, then resets backwards to `1900 / 0 / 0 / 0` in `useEffect` and calls `setCounts` ~60 times/sec via React state. | Start display cleanly at `start` values when motion is allowed or mutate text via DOM refs without triggering 63 React renders. |
| **B-07** | **Medium** | Confirmed Bug | Card Unhover Delay (`ServiceGallery`, `History`, `Resources`, `OpenPosition`) | `src/styles/global.css#L2942-L2954,L3388-L3399,L4394-L4407,L5493-L5512` | `.is-reveal-ready` attaches stagger `transition-delay` (`calc(...)`) to `transform`; `:hover` overrides `transition-delay: 0s`, causing cards to freeze for `0.1s–0.38s` before dropping back when mouse leaves. | Clear stagger `transition-delay` cleanly on `.is-visible` once revealed (or use a dedicated inner card wrapper for hover vs reveal transforms). |
| **B-08** | **Medium** | Confirmed Bug | Duplicate/Overlapping Reveal Rules (`HeritageShowcaseSection`) | `src/styles/global.css#L758-L770,L5379-L5405` | `.heritage-intro` defines opacity/translate reveal on `.heritage-intro-media` & `.heritage-intro-content` at lines `758–770`, AND nested `.heritage-intro-media img` `clip-path` + `.heritage-benefit-item` staggered reveals at lines `5379–5405`. | Consolidate into a single non-nested reveal layer to avoid compounded GPU `clip-path` + `opacity` transitions. |
| **B-09** | **Medium** | Confirmed Bug | Homepage `ServiceGallery` External CDN Dependency | `src/data/site.js#L26` (`serviceGallery[0].image`) | References `photos.hero` (`static.wixstatic.com`), whereas local `/images/well-drilling-rig-site.jpg` already exists in `public/images/`. | Point `serviceGallery[0].image` to local `/images/well-drilling-rig-site.jpg` to eliminate external CDN latency. |
| **B-10** | **Medium** | Confirmed Issue | Mobile Viewport Section Reveals (`useRevealOnScroll` threshold) | `src/pages/Services.jsx`, `History.jsx`, `OpenPosition.jsx`, `Resources.jsx` | Tall stacked mobile sections (`> 1000px`) with `threshold: 0.12–0.14` remain at `opacity: 0` until a large vertical slice scrolls into view. | Lower `threshold` to `0.04` (or observe headings/grid rows individually rather than whole `<section>` bands) with `rootMargin: '0px 0px -16px 0px'`. |
| **B-11** | **Low** | Potential Improvement | Mobile Navigation Drawer UX & Accessibility | `src/components/Header.jsx#L59-L68`, `src/styles/global.css#L4601-L4620` | Mobile `.nav.open` toggles via `display: none/flex` (no animation), uses `backdrop-filter: blur(14px)` across full screen, and doesn't close on `Escape` or outside tap. | Add `Escape` / outside-click close matching desktop `Navbar.jsx`, and use lightweight opacity/transform transition without heavy blur on mobile if sluggish. |
| **B-12** | **Low** | Potential Improvement | Contact Form `setTimeout` Cleanup | `src/pages/Contact.jsx#L113-L116` | Uncleaned `window.setTimeout(..., 250)` could execute after route unmount. | Track timeout ref and clear it in a cleanup `useEffect`. |
| **B-13** | **Low** | Confirmed Improvement | Missing Image Intrinsic Dimensions & Priority Attributes | `src/components/Hero.jsx`, inner page heroes, `Header.jsx` | Hero & UI `<img>` tags lack `width`/`height` attributes and `fetchPriority="high"` on LCP images (`decoding="async"` missing outside `ProudMembers`). | Add `width` and `height` HTML attributes to all `<img>` tags, `fetchPriority="high"` on each page hero image, and `decoding="async"` on non-hero images. |
| **B-14** | **Low** | Potential Improvement | Unused Legacy Components & Imports | `src/components/FeatureBand.jsx`, `PageIntro.jsx`, `ResourceCard.jsx`, `src/pages/Home.jsx#L14`, `public/images/nh-service-area.png` | Unused components/assets and dead `CtaStrip` import in `Home.jsx` (note `FeatureBand.jsx` references external Wix URL). | Remove unused `CtaStrip` import in `Home.jsx` and archive/remove unused legacy components and `nh-service-area.png` after confirming they are not needed. |

---

## 10. Recommended Improvements

1. **Optimize Image Pipeline First (Biggest Speed & Smoothness Win):** Compressing the 4 multi-megabyte PNGs (`Hero`, `Header` logo, `History` portraits) and Service JPEGs reduces initial Home load by `~90%+` (`> 6 MB` → `< 250 KB`), eliminating decode stutters during scroll and `clip-path` reveals.
2. **Defer 3D Viewer Loading Until Near Viewport:** Guard `<RigViewer3D>` mount with a `rootMargin: '400px'` `IntersectionObserver`, pause `frameloop` when scrolled away, and freeze `<ContactShadows frames={1} />` so WebGL does not contend with hero painting or battery/scroll smoothness on mobile.
3. **Eliminate FOIC & Instant Hero Blocking:** Replace above-the-fold `opacity: 0` hero entrance delays (`0.16s–0.46s`) with subtle transform-only/zero-delay paint or immediate visibility on LCP, and fix `useRevealOnScroll` so initially visible blocks never dip to `opacity: 0`.
4. **Decouple Scroll Reveal & Hover Styles:** Move hover lift/scale onto inner elements or remove stagger `transition-delay` once `.is-visible` finishes, and scope hover lift rules inside `@media (hover: hover) and (pointer: fine)` to eliminate mobile sticky hovers.
5. **Add Global Route Scroll Reset & Shared `RevealSection` Helper:** Reset scroll to top on `pathname` changes (`App.jsx`/`Layout.jsx`) and extract the repeated `*Band` wrapper cleanly.

---

## 11. Exact Files That May Need Modification in a Future Implementation

- **Assets (`public/`):** `Gemini_Generated_Image_nm8gh5nm8gh5nm8g.png`, `Gemini_Generated_Image_1t2ui01t2ui01t2u.png`, `contoocook-owner.png`, `contoocook-vice.png`, `images/history-first-job.jpg`, `images/hydrofracking.jpg`, `images/pump-service.jpg`, `images/water-testing.jpg`, `images/well-drilling-rig-site.jpg` (optimize/convert formats; keep paths or update references).
- **Hooks & Routing:** `src/hooks/useRevealOnScroll.js`, `src/App.jsx`, `src/components/Layout.jsx`.
- **Components:** `src/components/RigShowcaseSection.jsx`, `src/components/RigViewer3D.jsx`, `src/components/StatsBand.jsx`, `src/components/Hero.jsx`, `src/components/Header.jsx`, `src/components/ProudMembers.jsx`, `src/components/HeritageShowcaseSection.jsx`, `src/components/ServiceGallery.jsx`.
- **Data & Pages:** `src/data/site.js`, `src/pages/Home.jsx`, `src/pages/Services.jsx`, `src/pages/History.jsx`, `src/pages/Resources.jsx`, `src/pages/OpenPosition.jsx`, `src/pages/Contact.jsx`.
- **Styles:** `src/styles/global.css`.

---

## 12. Prioritized Implementation Plan

### Phase 1 — High-Impact Load & Rendering Fixes (No Visual Redesign)
1. Optimize multi-megabyte `public/` images (`Hero`, `Header` logo, `History` portraits, `ServiceGallery` images) and point `serviceGallery[0]` in `src/data/site.js` to local `/images/well-drilling-rig-site.jpg`.
2. Add `width`/`height`, `fetchPriority="high"` (hero images), and `decoding="async"` across `<img>` elements.
3. Gate `RigViewer3D` mounting in `RigShowcaseSection.jsx` with a proximity `IntersectionObserver`, remove top-level `useGLTF.preload`, set `frames={1}` on `ContactShadows`, and suspend `useFrame` / `frameloop` when offscreen.

### Phase 2 — Smoothness & Bug Fixes
4. Fix `useRevealOnScroll.js` two-step opacity blink (FOIC) and lower threshold (`0.04`–`0.06`) for tall mobile sections.
5. Add automatic scroll-to-top on non-hash route changes (`App.jsx`/`Layout.jsx`).
6. Fix `.heritage-badge` hover lock (`animation-fill-mode: backwards`) and remove card unhover stagger lag (`global.css`), scoping hover scale/lift to `@media (hover: hover) and (pointer: fine)`.
7. Fix `StatsBand.jsx` backward reset (`1936 → 1900`) and replace 60fps React `setCounts` loop with ref-based DOM updates; add `clearTimeout` cleanup in `Contact.jsx`.

### Phase 3 — Polish, Consolidation & Accessibility
8. Consolidate duplicate `.heritage-intro` reveal rules in `global.css` and remove unused imports (`Home.jsx` `CtaStrip`).
9. Add `Escape` key / outside-click close to mobile `Header.jsx` drawer and reduce/remove expensive mobile full-width `backdrop-filter` if profiling shows frame drops.
10. Re-verify `npm run build`, Lighthouse LCP/CLS/INP, mobile/tablet/desktop viewports, and `prefers-reduced-motion` after changes.
