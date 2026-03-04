"use client";

import { motion } from "framer-motion";
import HeroSlider from "./HeroSlider";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Beautiful slider background */}
      <HeroSlider />

      {/* Content overlay - centered */}
      <div className="relative z-10 px-4 sm:px-6 text-center max-w-4xl mx-auto">
        <motion.p
          className="font-heading text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase text-[var(--gold)] mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Luxury Gold Jewelry
        </motion.p>
        {/* Decorative line */}
        <motion.div
          className="w-12 h-px bg-[var(--gold)] mx-auto mb-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
        <motion.h1
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-[var(--foreground)] leading-[1.1] mb-5 [text-shadow:0_1px_2px_rgba(255,255,255,0.8)]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          Where Elegance
          <br />
          <span className="text-[var(--gold)] [text-shadow:0_1px_2px_rgba(255,255,255,0.6)]">Meets Craftsmanship</span>
        </motion.h1>
        <motion.p
          className="text-[var(--foreground)]/90 text-base sm:text-lg max-w-xl mx-auto font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Discover fine gold jewelry—bangles, rings, earrings, necklaces & full sets for every occasion.
        </motion.p>
      </div>

      {/* Scroll indicator - elegant */}
      {/* <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--foreground)]/50 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase font-medium">Scroll</span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-[var(--gold)]/60 to-transparent rounded-full overflow-hidden"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div className="w-full h-2 bg-[var(--gold)] rounded-full" />
        </motion.div>
      </motion.div> */}
    </section>
  );
}
