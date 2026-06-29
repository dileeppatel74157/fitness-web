import Image from "next/image";
import { facilities } from "@/lib/data";
import Reveal from "../ui/Reveal";

export default function Facilities() {
  return (
    <section id="facilities" className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-ink-600" />

      <div className="shell relative z-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="eyebrow mb-4">Facilities</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mx-auto max-w-2xl text-white">
              A sanctuary engineered for recovery and performance
            </h2>
          </Reveal>
        </div>

        {/* Masonry-like grid */}
        <div className="grid gap-4 md:grid-cols-3 md:grid-rows-4">
          {facilities.map((fac, i) => (
            <Reveal
              key={fac.name}
              delay={i * 0.06}
              className={fac.span || ""}
            >
              <div className="group relative h-full min-h-[240px] overflow-hidden rounded-md">
                <Image
                  src={fac.image}
                  alt={fac.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

                {/* Label */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl font-light text-white">
                    {fac.name}
                  </h3>
                </div>

                {/* Hover border */}
                <div className="pointer-events-none absolute inset-0 border border-gold/0 transition-colors duration-500 group-hover:border-gold/40" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
