"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";

const field =
  "w-full rounded-xl border-[3px] border-ink bg-paper px-4 py-3 text-sm font-semibold outline-none transition-colors focus:bg-butter/50";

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
    <div className="rounded-[1.75rem] border-[3px] border-ink bg-cream p-7 shadow-[5px_5px_0_0_var(--color-ink)] sm:p-9">
      <h2 className="text-2xl">Ask for a table</h2>
      <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">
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
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-terracotta px-6 py-3.5 font-display text-sm font-bold text-cream shadow-[4px_4px_0_0_var(--color-ink)] transition-transform hover:-translate-y-0.5"
        >
          Send the request
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </button>

        {sent ? (
          <p className="text-xs font-semibold text-ink/70">
            Your mail app should have opened with the request. If nothing happened, write to {site.email}.
          </p>
        ) : (
          <p className="text-xs font-semibold text-ink/60">This opens your email app. Nothing is stored on the site.</p>
        )}
      </form>
    </div>
  );
}
