"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { GOLD_IMAGES } from "@/lib/images";

const slides = GOLD_IMAGES.gallery;
const AUTO_PLAY_MS = 4500;

export default function Gallery() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, AUTO_PLAY_MS);
    return () => clearInterval(t);
  }, []);

  const goTo = (index: number) => {
    setCurrent((index + slides.length) % slides.length);
  };

  return (
    <section className="px-4 sm:px-6 section-padding border-t border-[var(--border-neutral)] bg-white relative overflow-hidden">
      <div className="mx-auto max-w-5xl relative">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-[var(--gold)] mb-2">
            From our atelier
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[var(--foreground)]">
            Glimpses of gold
          </h2>
        </motion.div>

        {/* Slider */}
        <div className="relative">
          <div className="relative aspect-[4/5] sm:aspect-[3/2] rounded-xl overflow-hidden bg-[var(--surface)] border border-[var(--border-neutral)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <Image
                  src={slides[current]}
                  alt={`Gold jewelry ${current + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 1024px"
                  priority={current === 0}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev / Next */}
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => goTo(current - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border border-[var(--border-neutral)] flex items-center justify-center text-[var(--foreground)] hover:bg-white hover:border-[var(--gold)]/40 hover:text-[var(--gold)] transition-colors shadow-sm z-10"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => goTo(current + 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border border-[var(--border-neutral)] flex items-center justify-center text-[var(--foreground)] hover:bg-white hover:border-[var(--gold)]/40 hover:text-[var(--gold)] transition-colors shadow-sm z-10"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current ? "w-8 bg-[var(--gold)]" : "w-1.5 bg-[var(--foreground)]/25 hover:bg-[var(--foreground)]/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
