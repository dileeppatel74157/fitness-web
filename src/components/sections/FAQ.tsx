"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";
import { Plus } from "lucide-react";
import Reveal from "../ui/Reveal";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-ink-600" />
      <div className="noise-overlay absolute inset-0 opacity-[0.01]" />

      <div className="shell relative z-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="eyebrow mb-4">Questions</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mx-auto max-w-2xl text-white">
              Everything you need to know
            </h2>
          </Reveal>
        </div>

        {/* Accordion */}
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 0.06}>
              <div className="glass overflow-hidden rounded-md transition-all duration-500 hover:border-gold/20">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-start justify-between gap-6 p-6 text-left"
                >
                  <span className="font-display text-lg font-light text-white md:text-xl">
                    {faq.q}
                  </span>
                  <Plus
                    className={`h-5 w-5 flex-shrink-0 text-gold transition-transform duration-500 ${
                      open === i ? "rotate-45" : ""
                    }`}
                    strokeWidth={2}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-white/70">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
