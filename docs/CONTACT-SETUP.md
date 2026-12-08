# Contact form setup

The contact form uses the Resend email API. No email credentials are committed to the repository.

Configure these Vercel project environment variables for **Production, Preview and Development** as appropriate:

- `RESEND_API_KEY`: Resend API key with permission to send from the verified domain.
- `CONTACT_TO_EMAIL`: inbox that should receive portfolio enquiries.
- `CONTACT_FROM_EMAIL`: verified sender, for example `Portfolio <hello@your-verified-domain.example>`.

Redeploy after adding the variables. Until all three values are configured, the API returns a clear 503 response and the form displays the fallback instruction to connect through GitHub.

The endpoint validates input, enforces same-host Origin when supplied, rejects oversized or malformed fields, includes a honeypot, limits requests per runtime instance, and sends plain text only. The in-memory rate limit is best-effort on serverless infrastructure; use a shared durable rate limiter (such as Upstash Redis) before treating it as abuse-proof. Do not claim the inbox is live until a real end-to-end message is received.
