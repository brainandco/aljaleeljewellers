"use client";

import { motion } from "framer-motion";

const items = [
  { title: "22K & 24K Gold", desc: "Only certified purity. Every piece hallmarked for authenticity.", icon: "◆" },
  { title: "Handcrafted", desc: "Traditional techniques meet modern design. No mass production.", icon: "◇" },
  { title: "Lifetime Care", desc: "Expert cleaning, resizing & repairs. We stand behind our work.", icon: "○" },
  { title: "Secure & Insured", desc: "Safe delivery and insured shipments. Shop with confidence.", icon: "✓" },
];

export default function WhyUs() {
  return (
    <section className="px-4 sm:px-6 section-padding border-t border-[var(--border)] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(201,162,39,0.04),transparent)] pointer-events-none" />
      <div className="mx-auto max-w-7xl relative">
        <motion.h2 className="font-heading text-2xl sm:text-3xl font-semibold text-center text-[var(--foreground)] mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          Why AlJaleel Jewellers
        </motion.h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div key={item.title} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} whileHover={{ y: -4, borderColor: "rgba(201,162,39,0.35)", boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}>
              <span className="text-2xl text-[var(--gold)] block mb-3">{item.icon}</span>
              <h3 className="font-heading font-semibold text-[var(--foreground)] mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--foreground)]/70">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
