"use client";

import { useState } from "react";

const CONTACT_EMAIL = "contact@brainrotnest.com";

const inputStyle = {
  width: "100%",
  backgroundColor: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: "12px",
  padding: "12px 16px",
  color: "var(--color-text)",
  fontSize: "0.95rem",
  outline: "none",
  transition: "border-color 0.2s",
} as React.CSSProperties;

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", topic: "General Inquiry", message: "" });
  const [openedMail, setOpenedMail] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const buildMailtoUrl = () => {
    const subject = `[BrainrotNest] ${form.topic} — from ${form.name || "Visitor"}`;
    const body = `Name: ${form.name}\nReply-To Email: ${form.email}\nTopic: ${form.topic}\n\nMessage:\n${form.message}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailtoUrl();
    setOpenedMail(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {openedMail && (
        <div
          className="rounded-2xl p-6"
          style={{
            backgroundColor: "rgba(74,222,128,0.08)",
            border: "1px solid rgba(74,222,128,0.28)",
          }}
        >
          <p className="font-bold text-base mb-1" style={{ color: "#4ade80" }}>
            ✉️ Your email draft is ready!
          </p>
          <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--color-text-muted)" }}>
            Your default email app should have opened with your message pre-filled to{" "}
            <strong style={{ color: "var(--color-text)" }}>{CONTACT_EMAIL}</strong>. If it did not open, click below or copy our email address directly.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildMailtoUrl()}
              className="px-4 py-2 rounded-xl text-xs font-bold"
              style={{ backgroundColor: "#4ade80", color: "#052e16" }}
            >
              Open Email App Again
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                color: "var(--color-text)",
                border: "1px solid rgba(255,255,255,0.14)",
              }}
            >
              {copied ? "✓ Email Copied!" : `Copy ${CONTACT_EMAIL}`}
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold mb-2" style={{ color: "var(--color-text-muted)" }}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold mb-2" style={{ color: "var(--color-text-muted)" }}>
            Your Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="your@email.com"
            value={form.email}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="topic" className="block text-sm font-semibold mb-2" style={{ color: "var(--color-text-muted)" }}>
            Topic
          </label>
          <select
            id="topic"
            name="topic"
            value={form.topic}
            onChange={handleChange}
            style={{ ...inputStyle, backgroundColor: "#16162a" }}
          >
            <option value="General Inquiry">General Inquiry</option>
            <option value="Character / Lore Suggestion">Character / Lore Suggestion</option>
            <option value="Bug Report">Bug Report</option>
            <option value="Copyright / Takedown Request">Copyright / Takedown Request</option>
            <option value="Advertising / Partnership">Advertising / Partnership</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-semibold mb-2" style={{ color: "var(--color-text-muted)" }}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell us what's on your mind..."
            value={form.message}
            onChange={handleChange}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="px-7 py-3 rounded-xl text-sm font-bold cursor-pointer transition-opacity duration-200 hover:opacity-85 active:scale-95"
            style={{ backgroundColor: "#4ade80", color: "#052e16" }}
          >
            Compose Email →
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-opacity duration-200 hover:opacity-85"
            style={{
              backgroundColor: "rgba(255,255,255,0.06)",
              color: "var(--color-text-muted)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {copied ? "✓ Copied!" : "Copy Email Address"}
          </button>
        </div>
      </form>
    </div>
  );
}
