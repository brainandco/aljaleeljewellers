"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Product, Category } from "@/lib/products";

function formatPrice(price: number, currency: string) {
  if (currency === "INR") {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
  }
  return `${currency} ${price.toLocaleString()}`;
}

export default function ProductDetailClient({
  product,
  category,
  categoryLabel,
  relatedProducts,
}: {
  product: Product;
  category: Category;
  categoryLabel: string;
  relatedProducts: Product[];
}) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <motion.nav
          className="flex items-center gap-2 text-sm text-[var(--foreground)]/60 mb-8 flex-wrap"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link href="/" className="hover:text-[var(--gold)] transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/collections/${category}`} className="hover:text-[var(--gold)] transition-colors">
            {categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[var(--foreground)]">{product.name}</span>
        </motion.nav>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="aspect-[4/5] relative rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.images[selectedImageIndex] ?? product.images[0]}
                    alt={`${product.name} - view ${selectedImageIndex + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, i) => (
                  <motion.button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImageIndex(i)}
                    className={`relative shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                      selectedImageIndex === i ? "border-[var(--gold)]" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            className="lg:py-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-sm font-semibold tracking-wider text-[var(--gold)] uppercase mb-2">
              {categoryLabel}
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-[var(--foreground)] mb-3">
              {product.name}
            </h1>
            {product.tagline && (
              <p className="text-[var(--foreground)]/70 text-lg italic mb-4">&ldquo;{product.tagline}&rdquo;</p>
            )}
            <p className="font-heading text-2xl text-[var(--gold)] mb-6">
              {formatPrice(product.price, product.currency)}
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex flex-wrap gap-4">
                <div className="px-4 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-xs text-[var(--foreground)]/60 uppercase tracking-wider">Weight</span>
                  <p className="font-heading font-semibold text-[var(--foreground)]">{product.weight}</p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-xs text-[var(--foreground)]/60 uppercase tracking-wider">Purity</span>
                  <p className="font-heading font-semibold text-[var(--foreground)]">{product.purity}</p>
                </div>
                {product.occasion && (
                  <div className="px-4 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                    <span className="text-xs text-[var(--foreground)]/60 uppercase tracking-wider">Occasion</span>
                    <p className="font-heading font-semibold text-[var(--foreground)]">{product.occasion}</p>
                  </div>
                )}
                {product.inStock && (
                  <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                    <span className="text-xs text-emerald-400 uppercase tracking-wider">Status</span>
                    <p className="font-heading font-semibold text-emerald-400">In stock</p>
                  </div>
                )}
              </div>
            </div>

            <div className="prose prose-invert max-w-none mb-8">
              <h2 className="font-heading text-lg font-semibold text-[var(--foreground)] mb-2">Description</h2>
              <p className="text-[var(--foreground)]/80 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <motion.a
                href="/#contact"
                className="inline-flex items-center justify-center px-8 py-4 font-heading text-sm font-semibold bg-[var(--gold)] text-white rounded-xl"
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(201,162,39,0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                Inquire now
              </motion.a>
              <Link href={`/collections/${category}`}>
                <motion.span
                  className="inline-flex items-center justify-center px-8 py-4 font-heading text-sm font-semibold border-2 border-[var(--gold)]/50 text-[var(--gold)] rounded-xl"
                  whileHover={{ scale: 1.03, backgroundColor: "rgba(201,162,39,0.1)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Back to {categoryLabel}
                </motion.span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <motion.section
            className="mt-24 pt-16 border-t border-[var(--border)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] mb-8">
              You may also like
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link href={`/collections/${category}/${p.slug}`} className="block group">
                    <article className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
                      <div className="aspect-[4/5] relative overflow-hidden">
                        <Image
                          src={p.images[0]}
                          alt={p.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, 25vw"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-heading font-semibold text-[var(--foreground)] group-hover:text-[var(--gold)] transition-colors line-clamp-1">
                          {p.name}
                        </h3>
                        <p className="text-sm text-[var(--gold)] font-medium mt-1">
                          {formatPrice(p.price, p.currency)}
                        </p>
                      </div>
                    </article>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}
