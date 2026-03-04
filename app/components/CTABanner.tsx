"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="px-4 sm:px-6 section-padding border-t border-[var(--border)] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(201,162,39,0.08),transparent)] pointer-events-none" />
      <motion.div
        className="relative mx-auto max-w-4xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10 text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        whileHover={{ borderColor: "rgba(201,162,39,0.35)", boxShadow: "0 0 40px rgba(201,162,39,0.1)" }}
      >
        <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[var(--foreground)] mb-2">
          Visit our store or book a consultation
        </h2>
        <p className="text-[var(--foreground)]/70 text-sm sm:text-base mb-6 max-w-xl mx-auto">
          Experience our collections in person. Our experts will help you find the perfect piece.
        </p>
        <Link href="/#contact">
          <motion.span
            className="inline-flex items-center justify-center px-8 py-3 font-heading text-sm font-semibold bg-[var(--gold)] text-white rounded-lg"
            whileHover={{ scale: 1.04, boxShadow: "0 0 24px rgba(201,162,39,0.4)" }}
            whileTap={{ scale: 0.98 }}
          >
            Get in touch
          </motion.span>
        </Link>
      </motion.div>
    </section>
  );
}
