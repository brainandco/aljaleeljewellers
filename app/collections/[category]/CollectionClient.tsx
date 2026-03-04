"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Category } from "@/lib/products";
import type { Product } from "@/lib/products";

function formatPrice(price: number, currency: string) {
  if (currency === "INR") {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
  }
  return `${currency} ${price.toLocaleString()}`;
}

export default function CollectionClient({
  category,
  title,
  description,
  products,
}: {
  category: Category;
  title: string;
  description: string;
  products: Product[];
}) {
  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 bg-white">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)] mb-4">
            {title}
          </h1>
          <p className="text-[var(--foreground)]/70 max-w-xl mx-auto text-sm">
            {description}
          </p>
          <Link href="/#trends" className="inline-block mt-6">
            <span className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-[var(--foreground)] border border-[var(--foreground)] rounded-sm hover:bg-[var(--foreground)] hover:text-white transition-colors">
              View all
            </span>
          </Link>
        </motion.div>

        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06 } },
          }}
        >
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4 }}
            >
              <Link href={`/collections/${category}/${product.slug}`} className="block group">
                <article className="product-card-white rounded-sm overflow-hidden h-full flex flex-col bg-white border border-[var(--border-neutral)] hover:border-[var(--border)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-all duration-300">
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
                    <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white/50 to-transparent pointer-events-none" />
                    <span className="absolute top-3 left-3 text-[10px] font-medium text-[var(--foreground)]/80 uppercase tracking-wider">
                      {product.purity}
                    </span>
                  </div>
                  <div className="p-5 pt-4 text-center bg-white border-t border-[var(--border-neutral)]">
                    <h2 className="font-heading text-sm font-semibold text-[var(--foreground)] tracking-tight line-clamp-2 group-hover:text-[var(--gold)] transition-colors">
                      {product.name}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
                      {formatPrice(product.price, product.currency)}
                    </p>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {products.length === 0 && (
          <motion.p
            className="text-center text-[var(--foreground)]/60 py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No items in this collection yet.
          </motion.p>
        )}
      </div>
    </div>
  );
}
