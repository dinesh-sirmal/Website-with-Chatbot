'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-2xl px-6 py-16 md:py-24">
      <p className="font-display text-sm uppercase tracking-[0.3em] text-brick">
        Contact
      </p>
      <h1 className="mt-3 font-display text-4xl uppercase tracking-wide text-navy">
        Send a message
      </h1>
      <p className="mt-3 text-ink/75">
        This form doesn't send anywhere yet — it's a placeholder for the demo.
        Once your backend is connected, wire the submit handler up to it.
      </p>

      {submitted ? (
        <div className="mt-8 rounded-card border-2 border-sage bg-sage/10 p-6">
          <p className="font-display text-lg uppercase tracking-wide text-navy">
            Message received
          </p>
          <p className="mt-2 text-ink/75">
            Thanks, {form.name || 'traveler'} — in a live build, this is where
            a confirmation and next steps would appear.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm({ name: '', email: '', message: '' });
            }}
            className="mt-4 font-display text-sm uppercase tracking-wider text-brick hover:underline"
          >
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <label className="block">
            <span className="font-display text-sm uppercase tracking-wider text-ink/60">
              Name
            </span>
            <input
              type="text"
              required
              value={form.name}
              onChange={handleChange('name')}
              className="mt-2 w-full rounded-card border-2 border-ink/15 bg-paper px-4 py-2 text-ink focus:border-brick focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="font-display text-sm uppercase tracking-wider text-ink/60">
              Email
            </span>
            <input
              type="email"
              required
              value={form.email}
              onChange={handleChange('email')}
              className="mt-2 w-full rounded-card border-2 border-ink/15 bg-paper px-4 py-2 text-ink focus:border-brick focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="font-display text-sm uppercase tracking-wider text-ink/60">
              Message
            </span>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={handleChange('message')}
              className="mt-2 w-full rounded-card border-2 border-ink/15 bg-paper px-4 py-2 text-ink focus:border-brick focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="rounded-card bg-brick px-6 py-3 font-display text-sm uppercase tracking-wider text-paper transition-transform hover:-translate-y-0.5"
          >
            Send message
          </button>
        </form>
      )}
    </section>
  );
}
