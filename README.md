# Thaiman Organic Seed Savers — Immersive 3D Site

An Awwwards-quality reimagining of [thaiman.in](https://thaiman.in) built with **React + Vite + Three.js (@react-three/fiber / drei) + GSAP**. It preserves the original brand, content and structure while layering an immersive 3D world and premium motion on top.

> _Grow Natural. Eat Pure. Live Healthy._

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # preview the production build
```

> On a locked-down sandbox you may need `npm approve-scripts esbuild` once so Vite's native binary installs.

## What's inside

| Requirement | Where |
| --- | --- |
| Interactive 3D hero scene | `src/three/Scene.jsx` — refractive honey drop, floating seeds, leaves & pollen |
| Scroll-controlled camera (GSAP ScrollTrigger) | `src/three/Experience.jsx` (`ScrollDriver`) → `Scene.jsx` (`CameraRig`, keyframed waypoints) |
| Floating brand-inspired 3D objects | `Seed.jsx`, `Leaf.jsx`, `HoneyDrop.jsx`, `Pollen.jsx` |
| Dynamic lighting & shadows | `Scene.jsx` — arcing sun key light, colored point lights, `ContactShadows` |
| Smooth section reveals | `hooks/useReveal.js` (ScrollTrigger.batch) + `[data-reveal]` |
| Micro-interactions | `MagneticButton.jsx`, 3D-tilt product cards, animated nav underlines |
| Smooth scrolling | `hooks/useSmoothScroll.js` — Lenis synced to the GSAP ticker |
| Performance (60 FPS target) | capped `dpr`, `AdaptiveDpr`/`AdaptiveEvents`, instanced pollen, lazy-loaded WebGL bundle, reduced-motion fallbacks |
| Reusable architecture | data-driven sections from `src/data/site.js` |

## Architecture

```
src/
├─ main.jsx / App.jsx          # entry + page composition (WebGL lazy-loaded)
├─ data/site.js                # single content source (brand, products, seeds…)
├─ hooks/                      # useSmoothScroll (Lenis+GSAP), useReveal
├─ three/                      # WebGL layer
│  ├─ Experience.jsx           # fixed <Canvas> + scroll driver
│  ├─ Scene.jsx                # camera rig, lights, composition
│  ├─ scrollStore.js           # bridges scroll/pointer into the render loop
│  └─ Seed / Leaf / HoneyDrop / Pollen
├─ components/
│  ├─ Loader.jsx, Navbar.jsx
│  ├─ ui/MagneticButton.jsx
│  └─ sections/                # Hero, About, Products, Seeds, Contact, Footer
└─ styles/                     # global.css + components.css
```

## Design notes

- **Palette** — deep forest greens, raw-honey amber and cream, echoing the organic/earth-tone brand.
- **Type** — `Fraunces` (display serif) paired with `Manrope` (UI sans).
- **Accessibility** — semantic landmarks, keyboard-navigable, and full `prefers-reduced-motion` support (smooth scroll and reveals disable gracefully).
- **Resilience** — WebGL is feature-detected; if unsupported, the site renders fully without the 3D layer.
