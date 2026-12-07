import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 4;
const attempts = new Map<string, { count: number; resetAt: number }>();

function jsonError(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin) {
    try { if (new URL(origin).host !== host) return jsonError("Invalid request origin.", 403); }
    catch { return jsonError("Invalid request origin.", 403); }
  }

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const record = attempts.get(forwarded);
  if (record && record.resetAt > now && record.count >= MAX_REQUESTS) return jsonError("Too many messages. Please try again later.", 429);
  attempts.set(forwarded, record && record.resetAt > now ? { count: record.count + 1, resetAt: record.resetAt } : { count: 1, resetAt: now + WINDOW_MS });

  let body: unknown;
  try { body = await request.json(); } catch { return jsonError("Invalid request body.", 400); }
  if (!body || typeof body !== "object") return jsonError("Invalid request body.", 400);
  const data = body as Record<string, unknown>;
  if (typeof data.website === "string" && data.website.trim()) return NextResponse.json({ ok: true });
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (name.length < 2 || name.length > 80) return jsonError("Please enter a name between 2 and 80 characters.", 400);
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonError("Please enter a valid email address.", 400);
  if (message.length < 10 || message.length > 4000) return jsonError("Your message must be between 10 and 4,000 characters.", 400);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return jsonError("The contact inbox is not configured yet. Please connect through GitHub for now.", 503);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Portfolio message from ${name}`, text: `Name: ${name}\nEmail: ${email}\n\n${message}` }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return jsonError("The message service could not accept your message. Please try again later.", 502);
    return NextResponse.json({ ok: true });
  } catch {
    return jsonError("The message service is temporarily unavailable.", 502);
  }
}
