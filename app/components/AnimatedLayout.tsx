"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplashScreen from "./SplashScreen";
import Hero from "./Hero";
import Collections from "./Collections";
import WhyUs from "./WhyUs";
import Stats from "./Stats";
import ProductTrends from "./ProductTrends";
import Gallery from "./Gallery";
import About from "./About";
import Testimonials from "./Testimonials";
import CTABanner from "./CTABanner";
import Contact from "./Contact";
import Footer from "./Footer";

export default function AnimatedLayout() {
  const [splashDone, setSplashDone] = useState(false);

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  return (
    <>
      <SplashScreen onComplete={handleSplashComplete} minDuration={2800} />
      <AnimatePresence>
        {splashDone && (
          <motion.div
            className="min-h-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Hero />
            <Collections />
            <WhyUs />
            <Stats />
            <ProductTrends />
            <Gallery />
            <About />
            <Testimonials />
            <CTABanner />
            <Contact />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
