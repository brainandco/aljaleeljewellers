"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "25+", label: "Years of trust" },
  { value: "50K+", label: "Happy customers" },
  { value: "100%", label: "Hallmarked gold" },
  { value: "500+", label: "Designs" },
];

export default function Stats() {
  return (
    <section className="px-4 sm:px-6 section-padding border-t border-[var(--border)]">
      <div className="mx-auto max-w-7xl">
        <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-6" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
          {stats.map((stat, i) => (
            <motion.div key={stat.label} className="text-center py-4" variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }} whileHover={{ scale: 1.03 }}>
              <motion.span className="font-heading text-3xl sm:text-4xl font-bold text-[var(--gold)] block" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.05 }}>{stat.value}</motion.span>
              <span className="text-sm text-[var(--foreground)]/70">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
