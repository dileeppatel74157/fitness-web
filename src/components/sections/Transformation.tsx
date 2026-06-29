"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { transformation } from "@/lib/data";
import Reveal from "../ui/Reveal";

export default function Transformation() {
  const container = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!container.current) return;
    const rect = container.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!container.current) return;
    const rect = container.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  };

  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-ink-600" />

      <div className="shell relative z-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="eyebrow mb-4">Results</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mx-auto max-w-2xl text-white">
              Real transformations, measured progress
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mx-auto max-w-4xl">
            {/* Before/After Slider */}
            <div
              ref={container}
              onMouseMove={onMove}
              onTouchMove={onTouchMove}
              className="relative aspect-[16/10] cursor-ew-resize select-none overflow-hidden rounded-md"
            >
              {/* After image (base layer) */}
              <Image
                src={transformation.after}
                alt="Transformation result"
                fill
                className="object-cover"
              />

              {/* Before image (clipped layer) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <Image
                  src={transformation.before}
                  alt="Transformation before"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Slider handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-gold shadow-[0_0_20px_rgba(212,175,55,0.6)]"
                style={{ left: `${position}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-ink shadow-lg">
                    <svg
                      className="h-5 w-5 text-gold"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path d="M8 9l4-4 4 4M16 15l-4 4-4-4" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Labels */}
              <div className="pointer-events-none absolute left-6 top-6 rounded bg-ink/70 px-3 py-1.5 font-jakarta text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                Before
              </div>
              <div className="pointer-events-none absolute right-6 top-6 rounded bg-ink/70 px-3 py-1.5 font-jakarta text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                After
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-white/60">
              Drag the slider to compare • 12-week Elite protocol
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
