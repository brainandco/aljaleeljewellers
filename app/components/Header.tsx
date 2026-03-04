"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_CATEGORIES, FULL_SETS_SUBLINKS, getProductsByCategory } from "@/lib/products";
import type { Category } from "@/lib/products";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [fullSetsOpen, setFullSetsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setFullSetsOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const isFullSets = (c: { category: Category }) => c.category === "marriage-sets";

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md border-[var(--border-neutral)]" : "bg-white/80 border-[var(--border-neutral)]/50"
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3">
        <Link href="/" className="font-heading text-xl font-semibold tracking-tight text-[var(--gold)] shrink-0">
          <motion.span
            className="block"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            AlJaleel Jewellers
          </motion.span>
        </Link>

        {/* Desktop nav with dropdowns */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link href="/">
            <motion.span
              className={`block px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                pathname === "/" ? "text-[var(--gold)]" : "text-[var(--foreground)]/90 hover:text-[var(--gold)]"
              }`}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              Home
            </motion.span>
          </Link>

          {NAV_CATEGORIES.map((navItem) => {
            if (isFullSets(navItem)) {
              return (
                <div
                  key={navItem.category}
                  className="relative"
                  onMouseEnter={() => setFullSetsOpen(true)}
                  onMouseLeave={() => setFullSetsOpen(false)}
                >
                  <button
                    type="button"
                    className={`px-4 py-2 text-sm font-medium rounded-md flex items-center gap-1 transition-colors ${
                      pathname.startsWith("/collections/marriage") ||
                      pathname.startsWith("/collections/party") ||
                      pathname.startsWith("/collections/occasion")
                        ? "text-[var(--gold)]"
                        : "text-[var(--foreground)]/90 hover:text-[var(--gold)]"
                    }`}
                  >
                    Full Sets
                    <motion.svg
                      className="w-3.5 h-3.5 ml-0.5 inline-block"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ rotate: fullSetsOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </button>
                  <AnimatePresence>
                    {fullSetsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 pt-1 min-w-[200px]"
                      >
                        <div className="rounded-xl border border-[var(--border)] bg-white/98 backdrop-blur-md border-[var(--border-neutral)] py-2 shadow-xl">
                          {FULL_SETS_SUBLINKS.map((sub) => (
                            <Link key={sub.href} href={sub.href} className="block">
                              <span className="block px-4 py-2.5 text-sm text-[var(--foreground)]/90 hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] transition-colors">
                                {sub.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            const isOpen = openDropdown === navItem.category;
            const products = getProductsByCategory(navItem.category);

            return (
              <div
                key={navItem.category}
                className="relative"
                onMouseEnter={() => setOpenDropdown(navItem.category)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link href={navItem.href}>
                  <motion.span
                    className={`block px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      pathname === navItem.href ? "text-[var(--gold)]" : "text-[var(--foreground)]/90 hover:text-[var(--gold)]"
                    }`}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {navItem.label}
                  </motion.span>
                </Link>
                <AnimatePresence>
                  {isOpen && products.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 pt-1 min-w-[280px]"
                    >
                      <div className="rounded-xl border border-[var(--border)] bg-white/98 backdrop-blur-md border-[var(--border-neutral)] py-2 shadow-xl">
                        <Link href={navItem.href} className="block px-4 py-2 border-b border-[var(--border)]">
                          <span className="text-sm font-semibold text-[var(--gold)]">View all {navItem.label}</span>
                        </Link>
                        {products.slice(0, 5).map((p) => (
                          <Link key={p.id} href={`/collections/${navItem.category}/${p.slug}`} className="block">
                            <span className="block px-4 py-2.5 text-sm text-[var(--foreground)]/90 hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] transition-colors truncate">
                              {p.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <Link href="/#about">
            <motion.span
              className="block px-4 py-2 text-sm font-medium text-[var(--foreground)]/90 hover:text-[var(--gold)] rounded-md transition-colors"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              About
            </motion.span>
          </Link>
          <Link href="/contact">
            <motion.span
              className={`block px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                pathname === "/contact" ? "text-[var(--gold)]" : "text-[var(--foreground)]/90 hover:text-[var(--gold)]"
              }`}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact
            </motion.span>
          </Link>
        </nav>

        {/* Mobile menu button */}
        <motion.button
          type="button"
          aria-label="Toggle menu"
          className="lg:hidden p-2 text-[var(--foreground)] rounded-md hover:bg-[var(--gold)]/10"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </motion.button>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="lg:hidden border-t border-[var(--border)] bg-white/98 backdrop-blur-md border-[var(--border-neutral)]"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto">
              <Link href="/" className="block py-2.5 text-[var(--foreground)] hover:text-[var(--gold)]" onClick={() => setMobileOpen(false)}>
                Home
              </Link>
              {NAV_CATEGORIES.filter((c) => !isFullSets(c)).map((navItem) => (
                <Link
                  key={navItem.category}
                  href={navItem.href}
                  className="block py-2.5 text-[var(--foreground)] hover:text-[var(--gold)]"
                  onClick={() => setMobileOpen(false)}
                >
                  {navItem.label}
                </Link>
              ))}
              <div className="pt-2 pb-1 text-xs font-semibold text-[var(--gold)]/80 uppercase tracking-wider">Full Sets</div>
              {FULL_SETS_SUBLINKS.map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  className="block py-2 pl-4 text-[var(--foreground)]/90 hover:text-[var(--gold)]"
                  onClick={() => setMobileOpen(false)}
                >
                  {sub.label}
                </Link>
              ))}
              <Link href="/#about" className="block py-2.5 text-[var(--foreground)] hover:text-[var(--gold)]" onClick={() => setMobileOpen(false)}>
                About
              </Link>
              <Link href="/contact" className="block py-2.5 text-[var(--foreground)] hover:text-[var(--gold)]" onClick={() => setMobileOpen(false)}>
                Contact
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
