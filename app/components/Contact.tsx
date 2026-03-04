"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [sending, setSending] = useState(false);
  const botcheckRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!WEB3FORMS_ACCESS_KEY) {
      setError(true);
      return;
    }
    setSending(true);
    setError(false);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload: Record<string, string> = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: "New message from AlJaleel Jewellers website",
      name: (formData.get("name") as string) || "",
      email: (formData.get("email") as string) || "",
      message: (formData.get("message") as string) || "",
    };
    if (botcheckRef.current?.value) payload.botcheck = botcheckRef.current.value;

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) setSubmitted(true);
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="px-4 sm:px-6 section-padding border-t border-[var(--border)] relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(201,162,39,0.06),transparent)] pointer-events-none" />
      <div className="mx-auto max-w-6xl relative">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-heading text-sm font-semibold tracking-[0.2em] uppercase text-[var(--gold)] mb-3">
            Get in Touch
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-[var(--foreground)] mb-6">
            Contact Us
          </h2>
          <p className="text-[var(--foreground)]/70 max-w-md mx-auto text-lg">
            Have a question or want to inquire about our latest jewelry? Send us a message and we&apos;ll get back to you shortly.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-6 text-[var(--foreground)]/80">
              <motion.p
                className="flex items-center gap-3 text-lg"
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="text-2xl">📍</span>
                <span>Visit our store or reach out for an appointment.</span>
              </motion.p>
              <motion.p
                className="flex items-center gap-3 text-lg"
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="text-2xl">✉️</span>
                <a href="mailto:info@aljaleeljewellers.com" className="text-[var(--gold)] hover:underline">
                  info@aljaleeljewellers.com
                </a>
              </motion.p>
              <motion.p
                className="flex items-center gap-3 text-lg"
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="text-2xl">📞</span>
                <span>
                  <a href="tel:+923006986897" className="text-[var(--gold)] hover:underline">+92 300 6986897</a>
                  <br />
                  <a href="tel:+923017918296" className="text-[var(--gold)] hover:underline">+92 301 7918296</a>
                </span>
              </motion.p>
            </div>

            <div className="mt-10 rounded-xl overflow-hidden border border-[var(--border)] aspect-video max-w-lg bg-[var(--surface)] flex items-center justify-center">
              <p className="text-[var(--foreground)]/50 text-sm">Map — add your store location embed</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-sm p-8"
              whileHover={{ boxShadow: "0 0 40px rgba(201,162,39,0.08)" }}
              transition={{ duration: 0.3 }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <motion.p
                    className="text-[var(--gold)] font-medium text-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    Thank you. We&apos;ll be in touch soon.
                  </motion.p>
                </motion.div>
              ) : error ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-4 text-center"
                >
                  <p className="text-red-600 font-medium">Something went wrong. Please try again or email us at info@aljaleeljewellers.com.</p>
                  <button
                    type="button"
                    onClick={() => setError(false)}
                    className="mt-3 text-sm text-[var(--gold)] hover:underline"
                  >
                    Try again
                  </button>
                </motion.div>
              ) : (
                <>
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    ref={botcheckRef}
                  />
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[var(--foreground)]/90 mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--foreground)]/40 focus:border-[var(--gold)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20 transition-all duration-200"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)]/90 mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--foreground)]/40 focus:border-[var(--gold)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20 transition-all duration-200"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[var(--foreground)]/90 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--foreground)]/40 focus:border-[var(--gold)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20 transition-all duration-200 resize-none"
                      placeholder="Your inquiry..."
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={sending}
                    className="w-full sm:w-auto px-10 py-4 font-heading text-sm font-semibold bg-[var(--gold)] text-white rounded-lg disabled:opacity-70 disabled:cursor-not-allowed"
                    whileHover={!sending ? { scale: 1.02, boxShadow: "0 0 25px rgba(201,162,39,0.3)" } : {}}
                    whileTap={!sending ? { scale: 0.98 } : {}}
                  >
                    {sending ? "Sending..." : "Send Message"}
                  </motion.button>
                </>
              )}
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
