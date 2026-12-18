"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";

const field =
  "w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm outline-none transition-colors focus:border-terracotta";

/**
 * A table request form with no backend. It opens the visitor's mail app with
 * everything filled in. Swap `handleSubmit` for a POST to your form service
 * (Formspree, Resend, a route handler) when the café has somewhere to send it.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Table request — ${data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `People: ${data.get("people")}`,
      `When: ${data.get("when")}`,
      "",
      `${data.get("message")}`,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className="rounded-card border border-ink/10 bg-cream p-7 sm:p-9">
      <h2 className="text-2xl">Ask for a table</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        We keep four tables for walk-ins and take requests for six or more. Tell us when, and we will write back the
        same day.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="eyebrow text-ink/50">Name</span>
            <input name="name" required className={`${field} mt-2`} placeholder="Your name" />
          </label>
          <label className="block">
            <span className="eyebrow text-ink/50">Phone</span>
            <input name="phone" required className={`${field} mt-2`} placeholder="+20 ..." />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="eyebrow text-ink/50">How many</span>
            <select name="people" className={`${field} mt-2`} defaultValue="2">
              {["2", "3", "4", "5", "6", "7", "8+"].map((n) => (
                <option key={n} value={n}>
                  {n} people
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="eyebrow text-ink/50">When</span>
            <input name="when" required type="datetime-local" className={`${field} mt-2`} />
          </label>
        </div>

        <label className="block">
          <span className="eyebrow text-ink/50">Anything we should know</span>
          <textarea name="message" rows={3} className={`${field} mt-2 resize-none`} placeholder="Birthday, buggy, allergies..." />
        </label>

        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-moss"
        >
          Send the request
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </button>

        {sent ? (
          <p className="text-xs text-ink/60">
            Your mail app should have opened with the request. If nothing happened, write to {site.email}.
          </p>
        ) : (
          <p className="text-xs text-ink/50">This opens your email app. Nothing is stored on the site.</p>
        )}
      </form>
    </div>
  );
}
