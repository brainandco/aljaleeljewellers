"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { getFeaturedProducts } from "@/lib/products";

function formatPrice(price: number, currency: string) {
  if (currency === "INR") {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
  }
  return `${currency} ${price.toLocaleString()}`;
}

export default function ProductTrends() {
  const featured = getFeaturedProducts(8);

  return (
    <section id="trends" className="px-4 sm:px-6 section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Section header - Zanvari style: centered, minimal */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)] mb-6">
            Featured collection
          </h2>
          <Link href="/collections/bangles" className="inline-block">
            <motion.span
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-[var(--foreground)] border border-[var(--foreground)] rounded-sm"
              whileHover={{ backgroundColor: "var(--foreground)", color: "#fff" }}
              whileTap={{ scale: 0.98 }}
            >
              View all
            </motion.span>
          </Link>
        </motion.div>

        {/* Product grid - clean white cards, image with subtle shadow */}
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06 } },
          }}
        >
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4 }}
            >
              <Link href={`/collections/${product.category}/${product.slug}`} className="block group">
                <article className="product-card-white product-card-hover rounded-sm overflow-hidden h-full flex flex-col bg-white">
                  {/* Image area - white bg, subtle shadow for "floating" look */}
                  <div className="relative aspect-square bg-white flex items-center justify-center p-6 sm:p-8">
                    <div className="relative w-full h-full product-image-float rounded-sm overflow-hidden">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                    {/* Subtle reflection strip at bottom */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white/60 to-transparent pointer-events-none"
                      aria-hidden
                    />
                  </div>
                  {/* Product info - name and price only, clean spacing */}
                  <div className="p-5 pt-4 text-center bg-white border-t border-[var(--border-neutral)]">
                    <h3 className="font-heading text-sm font-semibold text-[var(--foreground)] tracking-tight line-clamp-2 group-hover:text-[var(--gold)] transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
                      {formatPrice(product.price, product.currency)}
                    </p>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link href="/collections/bangles">
            <motion.span
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-[var(--foreground)] border border-[var(--foreground)] rounded-sm"
              whileHover={{ backgroundColor: "var(--foreground)", color: "#fff" }}
              whileTap={{ scale: 0.98 }}
            >
              View all
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
