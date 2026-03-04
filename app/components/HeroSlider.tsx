"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GOLD_IMAGES } from "@/lib/images";

const slides = GOLD_IMAGES.heroSlider;
const AUTO_PLAY_MS = 5500;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, AUTO_PLAY_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="absolute inset-0">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current}
          className="absolute inset-0 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: AUTO_PLAY_MS / 1000, ease: "linear" }}
          >
            <Image
              src={slides[current]}
              alt=""
              fill
              className="object-cover"
              priority={current === 0}
              sizes="100vw"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>
      {/* Lighter overlay so images show through more - elegant blend */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/55 to-white/85" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_40%,transparent_0%,rgba(255,255,255,0.4)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(184,134,11,0.08),transparent)]" />

      {/* Slider controls - dots only */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/90 backdrop-blur-sm border-2 border-neutral-300 shadow-md">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setCurrent(i)}
              className="group p-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-6 bg-[var(--gold)]"
                    : "w-1.5 bg-neutral-400 group-hover:bg-neutral-600"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
