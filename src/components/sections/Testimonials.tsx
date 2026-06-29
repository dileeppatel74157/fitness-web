"use client";

import { useState } from "react";
import Image from "next/image";
import { testimonials } from "@/lib/data";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Reveal from "../ui/Reveal";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((i) => (i + 1) % testimonials.length);
  const prev = () =>
    setCurrent((i) => (i - 1 + testimonials.length) % testimonials.length);

  const active = testimonials[current];

  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-gradient-to-b from-ink to-ink-800" />

      <div className="shell relative z-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="eyebrow mb-4">Member Stories</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mx-auto max-w-2xl text-white">
              What our members say
            </h2>
          </Reveal>
        </div>

        {/* Testimonial card */}
        <Reveal delay={0.2}>
          <div className="glass mx-auto max-w-4xl overflow-hidden rounded-md p-10 md:p-16">
            <div className="flex flex-col items-center gap-10 md:flex-row md:gap-16">
              {/* Portrait */}
              <div className="relative h-40 w-40 flex-shrink-0 overflow-hidden rounded-full">
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Stars */}
                <div className="mb-6 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-gold text-gold"
                      strokeWidth={0}
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="mb-6 font-display text-xl font-light leading-relaxed text-white md:text-2xl">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                {/* Attribution */}
                <div>
                  <p className="font-sans text-base font-semibold text-white">
                    {active.name}
                  </p>
                  <p className="text-sm text-white/60">{active.title}</p>
                </div>
              </div>
            </div>

            {/* Nav buttons */}
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white/70 transition-all hover:border-gold/50 hover:text-gold"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === current
                        ? "w-8 bg-gold"
                        : "w-2 bg-white/30 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                aria-label="Next testimonial"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white/70 transition-all hover:border-gold/50 hover:text-gold"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
