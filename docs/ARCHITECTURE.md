# Architecture decisions

## ADR-001: Next.js App Router
Use the App Router with server components by default. Interactive modules must be isolated as client components to limit shipped JavaScript.

## ADR-002: Progressive enhancement for WebGL
The portfolio must remain complete and navigable without WebGL. 3D and shader scenes are decorative or explanatory enhancements, not the only way to access information.

## ADR-003: Motion ownership
GSAP owns long-form, coordinated scroll timelines. Motion owns small React state transitions. A DOM element must not be animated by both engines at the same time.

## ADR-004: Native scrolling first
Do not globally hijack scrolling. Add Lenis only after testing keyboard, touch, reduced-motion and ScrollTrigger integration.

## ADR-005: Data integrity
Projects, dates, experience, certificates and metrics must come from verifiable user-provided or repository evidence. Unknown facts stay unpublished rather than being guessed.

## ADR-006: Audio opt-in
No autoplay audio. Audio-reactive visuals activate only after a clear user action and provide a persistent mute/stop control.

## ADR-007: Deployment
GitHub is the source of truth. Vercel preview deployments validate pull requests; production deployment follows review and an explicit merge to the production branch.
