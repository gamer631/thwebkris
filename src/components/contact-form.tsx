"use client";

import { useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(formData: FormData) {
    setStatus("sending"); setMessage("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(formData.entries())) });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Message could not be sent.");
      setStatus("sent"); setMessage("Message sent. Thank you — I'll get back to you.");
      (document.getElementById("contact-form") as HTMLFormElement | null)?.reset();
    } catch (error) {
      setStatus("error"); setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form id="contact-form" className="contact-form" action={(data) => void submit(data)}>
      <label>Your name<input name="name" autoComplete="name" minLength={2} maxLength={80} required placeholder="Name" /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" /></label>
      <label>What would you like to talk about?<textarea name="message" minLength={10} maxLength={4000} required rows={4} placeholder="Tell me a little about your idea…" /></label>
      <label className="contact-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="contact-cta magnetic" type="submit" disabled={status === "sending"}>{status === "sending" ? <><LoaderCircle className="spin" size={17} /> Sending…</> : <>Send a message <ArrowUpRight size={18} /></>}</button>
      {message && <p className={`form-feedback ${status}`} role="status">{message}</p>}
    </form>
  );
}
