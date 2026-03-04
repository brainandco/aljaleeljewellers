"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "The bridal set was beyond my expectations. The craftsmanship and the way it caught the light on my wedding day—unforgettable.",
    author: "Priya M.",
    role: "Bride",
  },
  {
    quote: "I have been buying gold from AlJaleel for years. Trust, quality, and beautiful designs. My go-to for every occasion.",
    author: "Rajesh K.",
    role: "Regular customer",
  },
  {
    quote: "Gifted my mother a necklace from their heritage collection. She was in tears. Thank you for such timeless pieces.",
    author: "Anita S.",
    role: "Customer",
  },
];

export default function Testimonials() {
  return (
    <section className="px-4 sm:px-6 section-padding border-t border-[var(--border)] relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(201,162,39,0.05),transparent)] pointer-events-none" />
      <div className="mx-auto max-w-7xl relative">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-[var(--gold)] mb-2">
            Testimonials
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[var(--foreground)]">
            Loved by many
          </h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -2, borderColor: "rgba(201,162,39,0.3)" }}
            >
              <p className="text-[var(--foreground)]/85 text-sm sm:text-base leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
              <footer>
                <cite className="font-heading font-semibold text-[var(--gold)] not-italic">{t.author}</cite>
                <span className="text-[var(--foreground)]/50 text-sm block">{t.role}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
