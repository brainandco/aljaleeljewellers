"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GOLD_IMAGES } from "@/lib/images";

export default function About() {
  return (
    <section id="about" className="px-4 sm:px-6 section-padding border-t border-[var(--border)] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[var(--gold)]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />
      <div className="mx-auto max-w-6xl relative">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            className="relative rounded-2xl overflow-hidden aspect-[4/3] max-lg:max-h-[400px]"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src={GOLD_IMAGES.craftsmanship}
              alt="AlJaleel Jewellers craftsmanship"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--overlay)]/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <motion.p
                className="font-heading text-[var(--gold)] text-sm tracking-[0.2em] uppercase"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Crafted with precision since day one
              </motion.p>
            </div>
          </motion.div>

          <div>
            <motion.p
              className="font-heading text-sm font-semibold tracking-[0.2em] uppercase text-[var(--gold)] mb-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Our Story
            </motion.p>
            <motion.h2
              className="font-heading text-2xl sm:text-3xl md:text-4xl font-semibold text-[var(--foreground)] mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              About AlJaleel Jewellers
            </motion.h2>
            <div className="space-y-6 text-[var(--foreground)]/80 leading-relaxed max-w-xl">
              {[
                "For generations, AlJaleel Jewellers has been synonymous with exceptional craftsmanship and timeless design. Our pieces are created for those who appreciate the finer things—where every detail is considered and every piece tells a story.",
                "We combine traditional techniques with a modern sensibility, offering gold jewelry that is both luxurious and wearable. From our atelier to your collection, we ensure quality and elegance in every piece.",
                "Discover the AlJaleel difference—sophisticated, luxurious, and crafted for the discerning customer.",
              ].map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
