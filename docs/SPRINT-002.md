# Sprint 002 — Cinematic Hero & Digital Matter

## Implemented scope
- Pujan Raut identity update throughout portfolio content and metadata.
- Dynamic hero name derived from typed profile data.
- React Three Fiber hero sculpture with a procedural distorted sphere, lighting, floating motion and pointer-responsive rotation.
- CSS fallback artwork remains underneath the WebGL canvas.
- GSAP hero entrance choreography and scroll-triggered section reveals.
- Desktop-only custom cursor with reduced-motion and touch-device guards.
- Existing content remains accessible if animation is unavailable.

## Motion ownership
- GSAP owns hero entrance and scroll reveal.
- React Three Fiber owns animation inside the canvas only.
- CSS owns ambient fallback animation and hover/focus states.
- No global smooth-scroll override is enabled.

## Deferred for subsequent sprints
- Full GLSL image distortion and postprocessing pipeline.
- Advanced magnetic button physics.
- Audio-reactive mode, which requires explicit opt-in.
- GitHub API-backed activity and verified project detail pages.
- Contact form delivery provider and server-side validation.

## Acceptance
- Name and metadata show Pujan Raut consistently.
- WebGL canvas is decorative and has a CSS fallback.
- Reduced-motion users do not receive the entrance/scroll choreography.
- Touch devices do not receive a custom cursor.
- Lint, typecheck and production build pass in GitHub Actions before release.
