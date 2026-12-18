"use client";

import { useState } from "react";
import { site } from "@/content/site";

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
    <div className="card-paper">
      <div aria-hidden className="gingham-soft h-2.5" />
      <div className="p-7 sm:p-9">
        <h2 className="text-[1.7rem]">Ask for a table</h2>
        <p className="mt-2 font-display text-[1rem] italic leading-relaxed text-ink-soft">
          We keep four tables for walk-ins and take requests for six or more. Tell us when, and we will write back the
          same day.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="smallcaps text-ink/45">Name</span>
              <input name="name" required className="field mt-1" placeholder="Your name" />
            </label>
            <label className="block">
              <span className="smallcaps text-ink/45">Phone</span>
              <input name="phone" required className="field mt-1" placeholder="+20 ..." />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="smallcaps text-ink/45">How many</span>
              <select name="people" className="field mt-1" defaultValue="2">
                {["2", "3", "4", "5", "6", "7", "8+"].map((n) => (
                  <option key={n} value={n}>
                    {n} people
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="smallcaps text-ink/45">When</span>
              <input name="when" required type="datetime-local" className="field mt-1" />
            </label>
          </div>

          <label className="block">
            <span className="smallcaps text-ink/45">Anything we should know</span>
            <textarea
              name="message"
              rows={3}
              className="field mt-1 resize-none"
              placeholder="Birthday, buggy, allergies..."
            />
          </label>

          <button type="submit" className="btn w-full">
            Send the request
          </button>

          <p className="text-[0.82rem] leading-relaxed text-ink/60">
            {sent
              ? `Your mail app should have opened with the request. If nothing happened, write to ${site.email}.`
              : "This opens your email app. Nothing is stored on the site."}
          </p>
        </form>
      </div>
    </div>
  );
}
