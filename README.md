# Krish Raut — Digital Frontier

An original, motion-led developer portfolio built with Next.js, TypeScript, GSAP, Motion and React Three Fiber. The creative direction takes inspiration from experimental creative-development work without reproducing any reference site's layout, assets, identity or animations.

## Product direction

- **Identity:** Krish Raut — Creative Developer / Web Engineer
- **Visual language:** Obsidian black, electric blue and ultraviolet; expressive typography; editorial asymmetry; restrained technical details.
- **Experience:** Eight connected chapters — Intro, About, Capabilities, Selected Work, Journey, Proof, Open Source and Contact.
- **Signature concept:** Digital Matter, an original abstract 3D visual system that evolves with interaction and scroll.
- **Accessibility:** Keyboard-first navigation, visible focus, semantic structure, reduced-motion support and no autoplay audio.
- **Responsive behavior:** Desktop receives the full visual experience; touch and lower-powered devices receive simplified effects and a readable layout.

## Architecture

### Application layer
- Next.js App Router for routes, layouts, metadata and server-rendered content.
- TypeScript for strict, explicit data and component contracts.
- React Server Components by default; client components only for interactive motion, cursor, canvas and navigation behavior.

### Presentation layer
- Tailwind CSS plus CSS custom properties for design tokens.
- Reusable semantic section, typography, button and project-card components.
- Content stored separately from presentation so project details can be verified and updated without rewriting layouts.

### Motion and interaction layer
- GSAP + ScrollTrigger for orchestrated chapter timelines and scroll choreography.
- Motion for focused component transitions and state-driven interactions.
- Lenis only if it can be integrated without competing with native scroll, accessibility or ScrollTrigger.
- Custom pointer effects are desktop-only and never replace the native pointer or keyboard interaction.

### 3D and graphics layer
- Three.js / React Three Fiber for the Digital Matter sculpture and optional particle environment.
- GLSL shader work is isolated behind progressive enhancement and lazy-loaded.
- Static CSS/SVG fallback is always available if WebGL is unavailable or reduced motion is requested.
- Canvas scenes must dispose geometries, materials, textures and event listeners on unmount.

### Data and integrations
- Local typed data for projects, skills, timeline and achievements.
- GitHub activity is a later integration; do not fabricate contribution counts or repository metrics.
- Contact form integration is deferred until a secure server-side delivery provider is configured. Never expose secrets in client code.

## Planned route and content structure

The initial release is a single-page portfolio with a project-detail route structure reserved for future expansion:

- `/` — complete portfolio narrative
- `/projects/[slug]` — optional detailed case studies, introduced after the main experience is stable

### Portfolio chapters
1. Intro — animated name, role, availability and primary actions.
2. About — factual personal introduction.
3. Capabilities — skills and technologies, without invented proficiency scores.
4. Selected Work — NP.ai, NIL.ai research work, Android AI, Mountain Rider and THWEBKRIS, with status and links verified before publication.
5. Journey — experience and milestones only when dates and claims are confirmed.
6. Proof — certificates and achievements only when verifiable.
7. Open Source — repository links and later live GitHub data.
8. Contact — accessible contact methods and a secure form when configured.

## Proposed source tree

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    layout/
    sections/
    ui/
    motion/
    three/
  data/
    profile.ts
    projects.ts
    skills.ts
    timeline.ts
  hooks/
  lib/
  styles/
public/
  images/
  models/
  textures/
  fonts/
  audio/
docs/
  ARCHITECTURE.md
  DESIGN-SYSTEM.md
  MOTION-SYSTEM.md
  CONTENT-VERIFICATION.md
```

## Delivery roadmap

| Sprint | Deliverable |
| --- | --- |
| 001 | Architecture, design tokens, responsive shell, metadata, navigation and semantic section scaffolding |
| 002 | Hero typography, intro choreography and original Digital Matter visual |
| 003 | Shared motion primitives, scroll orchestration, cursor and transitions |
| 004 | About, capabilities, selected projects, journey and proof content |
| 005 | 3D, shaders, particles, image distortion, previews and optional audio-reactive mode |
| 006 | GitHub integration, contact delivery, accessibility, performance, SEO and production verification |

## Engineering gates

- Strict TypeScript; no untyped application data.
- Lint, type-check and production build must pass before a sprint is called complete.
- Reduced-motion and no-WebGL paths must remain usable.
- No fabricated project metrics, employment history, certificates or contribution data.
- No sound without an explicit user action.
- Keep third-party scripts and client-side JavaScript to the minimum needed.
- Verify responsive layouts, keyboard navigation, focus states and color contrast.
- Deploy previews through Vercel; production promotion only after review.

## Sprint 001 acceptance criteria

- Next.js App Router project boots with documented scripts.
- Shared visual tokens establish the approved palette and typography.
- Navigation and page structure work on mobile and desktop.
- All eight portfolio chapters have semantic scaffolding.
- Metadata, favicon placeholders and social metadata foundations are configured.
- Reduced-motion preferences are respected by foundational interactions.
- No fake project statistics or unverified credentials are displayed.
- Lint, type-check and production build are verified in CI before completion.

## Status

Architecture documented. Sprint 001 implementation is the next delivery step. A sprint is not marked complete until code and verification evidence are available.
