# Sprint 004 — live integrations

## Delivered in this branch

- GitHub public profile counts and recent public event feed via a cached Next.js route handler.
- Permission-based audio visualizer. Microphone capture starts only after a visitor explicitly opts in and tracks are stopped when disabled or when the component unmounts.
- Contact form UI and a server-side Resend integration with input validation, origin checking, a honeypot and best-effort per-instance rate limiting.
- Contact setup guide documenting required Vercel environment variables and operational limitations.

## Deployment configuration still required

Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` in Vercel. The form intentionally fails closed with a clear message until configured. Never commit these values.

## Honest limitations

- GitHub's unauthenticated API rate limits can temporarily affect the activity feed. The UI has loading and error states.
- The contact rate limiter is in-memory and best-effort on serverless instances; it is not a substitute for a shared durable limiter under abuse.
- Audio visualization is local browser analysis only; it is not uploaded or stored.
- The existing React Three Fiber hero already uses a shader-based distortion material for the animated 3D object. This sprint does not claim a full-screen post-processing distortion shader.
- Certificate records and employment history remain intentionally unpopulated until verifiable source details are provided.
