"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Contact from "@/app/components/Contact";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Page header */}
      <section className="border-b border-[var(--border-neutral)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-8 sm:pt-16 sm:pb-10">
          <motion.nav
            aria-label="Breadcrumb"
            className="text-sm text-[var(--foreground)]/60 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[var(--gold)] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[var(--foreground)] font-medium" aria-current="page">
                Contact
              </li>
            </ol>
          </motion.nav>
          <motion.div
            className="text-center sm:text-left"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h1 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--foreground)]">
              Contact Us
            </h1>
            <p className="mt-2 text-[var(--foreground)]/70 max-w-xl">
              Have a question or want to inquire about our jewelry? Reach out — we&apos;d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      <Contact />
    </div>
  );
}
