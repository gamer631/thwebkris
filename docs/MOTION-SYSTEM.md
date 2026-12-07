# Motion system

## Principles
1. Motion communicates hierarchy, state or spatial continuity.
2. Content remains readable if all animation is disabled.
3. Respect prefers-reduced-motion.
4. Avoid scroll hijacking and long blocking intro sequences.
5. Never animate layout-heavy properties continuously when transform/opacity will work.

## Ownership
- GSAP: chapter timelines, ScrollTrigger pinning and orchestrated sequences.
- Motion: component state, menus, small transitions.
- CSS: simple ambient loops and hover/focus states.
- Three.js: canvas-local object animation only.

## Planned modules
- Intro typography reveal
- Digital Matter 3D scene
- Fluid pointer field (desktop, opt-in)
- Project preview transitions
- Chapter progress indicator
- Optional audio-reactive visualizer

## Fallbacks
- Reduced motion: remove parallax, pinning, cursor effects and auto-playing loops.
- Touch: no custom cursor; use tap and focus states.
- No WebGL: render a CSS/SVG artwork fallback.
- Low-power mode: lower particle count, pixel ratio and frame activity.
