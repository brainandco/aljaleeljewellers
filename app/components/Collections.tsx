"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  CATEGORY_LABELS,
  CATEGORY_DESCRIPTIONS,
  getProductsByCategory,
  FULL_SETS_SUBLINKS,
} from "@/lib/products";
import { GOLD_IMAGES } from "@/lib/images";
import type { Category } from "@/lib/products";

const CATEGORY_SLUGS: { category: Category; image: string }[] = [
  { category: "bangles", image: GOLD_IMAGES.bangles },
  { category: "rings", image: GOLD_IMAGES.rings },
  { category: "earrings", image: GOLD_IMAGES.earrings },
  { category: "necklaces", image: GOLD_IMAGES.necklaces },
];

export default function Collections() {
  return (
    <section id="collections" className="px-4 sm:px-6 section-padding bg-neutral-50/80 relative overflow-hidden">
      {/* Subtle decorative accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/30 to-transparent" />
      <div className="mx-auto max-w-7xl relative">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-[var(--gold)] mb-3">
            Explore
          </p>
          <div className="w-10 h-px bg-[var(--gold)] mx-auto mb-4" />
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--foreground)] mb-3">
            Shop by category
          </h2>
          <p className="text-[var(--foreground)]/75 max-w-xl mx-auto text-sm sm:text-base">
            Bangles, rings, earrings, necklaces, and full sets for marriage, party, and every occasion.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          {CATEGORY_SLUGS.map(({ category, image }, i) => {
            const products = getProductsByCategory(category);
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link href={`/collections/${category}`} className="block group">
                  <motion.article
                    className="relative rounded-2xl overflow-hidden border border-neutral-200/80 bg-white aspect-[4/5] shadow-sm hover:shadow-xl hover:border-[var(--gold)]/40 transition-all duration-300"
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  >
                    <Image
                      src={image}
                      alt={CATEGORY_LABELS[category]}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white drop-shadow-sm group-hover:text-[var(--gold)] transition-colors">
                        {CATEGORY_LABELS[category]}
                      </h3>
                      <p className="text-sm text-white/85 mt-1.5 line-clamp-2">
                        {CATEGORY_DESCRIPTIONS[category]}
                      </p>
                      <span className="inline-flex items-center gap-1.5 mt-3 text-sm font-medium text-[var(--gold)]">
                        {products.length} items
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </span>
                    </div>
                  </motion.article>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Full sets row */}
        <motion.p
          className="text-center text-xs font-semibold tracking-[0.15em] uppercase text-[var(--foreground)]/60 mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Full sets
        </motion.p>
        <motion.div
          className="grid gap-5 sm:grid-cols-3"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {FULL_SETS_SUBLINKS.map((sub, i) => (
            <Link key={sub.href} href={sub.href} className="block group">
              <motion.article
                className="relative rounded-2xl border border-neutral-200/80 bg-white overflow-hidden aspect-[4/3] min-h-[180px] shadow-sm hover:shadow-xl hover:border-[var(--gold)]/40 transition-all duration-300"
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                <Image
                  src={[GOLD_IMAGES.bridal, GOLD_IMAGES.jewelry1, GOLD_IMAGES.jewelry3][i]}
                  alt={sub.label}
                  fill
                  className="object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                  <h3 className="font-heading text-lg sm:text-xl font-semibold text-white drop-shadow-sm group-hover:text-[var(--gold)] transition-colors">
                    {sub.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-1">Complete sets for your special day</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--gold)] mt-3">
                    View collection
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </motion.article>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
