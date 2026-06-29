"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroImage } from "@/lib/data";
import Magnetic from "../ui/Magnetic";

const textVariants = {
  hidden: { opacity: 0, y: 60 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.15, duration: 1.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Hero image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage}
          alt="Elite athlete in a luxury black gym with dramatic gold lighting"
          fill
          priority
          quality={90}
          className="object-cover"
        />
        {/* Dark overlay + gold vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/60 to-ink/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08),transparent_70%)]" />
        {/* Noise texture */}
        <div className="noise-overlay absolute inset-0 opacity-[0.015] mix-blend-overlay" />
      </div>

      {/* Floating gold blob */}
      <div className="pointer-events-none absolute left-1/4 top-1/3 z-10 h-64 w-64 animate-floatBlob rounded-full bg-gold/10 blur-3xl" />

      {/* Content */}
      <div className="shell relative z-20 pb-20 pt-32">
        <div className="max-w-5xl">
          {/* Eyebrow */}
          <motion.p
            variants={textVariants}
            initial="hidden"
            animate="show"
            custom={0}
            className="eyebrow mb-6"
          >
            Aurum Athletics
          </motion.p>

          {/* Main headline */}
          <motion.h1
            variants={textVariants}
            initial="hidden"
            animate="show"
            custom={1}
            className="display-xl mb-7 text-white"
          >
            Train Beyond
            <br />
            <span className="gold-text">Limits</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={textVariants}
            initial="hidden"
            animate="show"
            custom={2}
            className="lede mb-10 max-w-xl"
          >
            Where luxury meets performance. Built for athletes who demand
            excellence.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="show"
            custom={3}
            className="flex flex-wrap gap-4"
          >
            <Magnetic>
              <a href="#contact" className="btn-gold">
                Join Now
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#coaches" className="btn-ghost">
                Book Personal Training
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="font-jakarta text-[0.65rem] uppercase tracking-[0.2em] text-white/50">
          Scroll
        </span>
        <div className="h-10 w-5 rounded-full border border-white/30">
          <div className="mt-2 h-1.5 w-1.5 mx-auto rounded-full bg-gold animate-scrollDot" />
        </div>
      </motion.div>
    </section>
  );
}
