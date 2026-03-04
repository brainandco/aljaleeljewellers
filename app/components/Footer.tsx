"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FULL_SETS_SUBLINKS, NAV_CATEGORIES } from "@/lib/products";

export default function Footer() {
  const mainLinks = NAV_CATEGORIES.filter((c) => c.category !== "marriage-sets").map((c) => ({
    label: c.label,
    href: c.href,
  }));

  return (
    <footer className="border-t border-[var(--border-neutral)] px-4 sm:px-6 py-12 bg-[var(--surface)] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_100%,rgba(201,162,39,0.04),transparent)] pointer-events-none" />
      <div className="mx-auto max-w-7xl relative">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/">
              <motion.span
                className="font-heading text-xl font-semibold text-[var(--gold)] block"
                whileHover={{ scale: 1.03 }}
              >
                AlJaleel Jewellers
              </motion.span>
            </Link>
            <p className="mt-3 text-sm text-[var(--foreground)]/60 max-w-xs">
              Luxury gold jewelry for every occasion. Bangles, rings, earrings, necklaces, and full sets.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider mb-4">
              Shop
            </h3>
            <ul className="space-y-2">
              {mainLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[var(--foreground)]/70 hover:text-[var(--gold)] transition-colors">
                    <motion.span className="inline-block" whileHover={{ x: 2 }}>{link.label}</motion.span>
                  </Link>
                </li>
              ))}
              {FULL_SETS_SUBLINKS.map((sub) => (
                <li key={sub.href}>
                  <Link
                    href={sub.href}
                    className="text-sm text-[var(--foreground)]/70 hover:text-[var(--gold)] transition-colors"
                  >
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider mb-4">
              Quick links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/#about" className="text-sm text-[var(--foreground)]/70 hover:text-[var(--gold)] transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-[var(--foreground)]/70 hover:text-[var(--gold)] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/#collections" className="text-sm text-[var(--foreground)]/70 hover:text-[var(--gold)] transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider mb-4">
              Contact
            </h3>
            <a href="mailto:info@aljaleeljewellers.com" className="text-sm text-[var(--foreground)]/70 hover:text-[var(--gold)] transition-colors block">
              info@aljaleeljewellers.com
            </a>
            <a href="tel:+923006986897" className="text-sm text-[var(--foreground)]/70 hover:text-[var(--gold)] transition-colors block mt-1">
              +92 300 6986897
            </a>
            <a href="tel:+923017918296" className="text-sm text-[var(--foreground)]/70 hover:text-[var(--gold)] transition-colors block mt-1">
              +92 301 7918296
            </a>
          </div>
        </div>

        <motion.p
          className="mt-12 pt-8 text-center text-sm text-[var(--foreground)]/50 border-t border-[var(--border-neutral)]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          © {new Date().getFullYear()} AlJaleel Jewellers. Crafted with care.
        </motion.p>
      </div>
    </footer>
  );
}
