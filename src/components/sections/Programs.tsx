import Image from "next/image";
import { programs } from "@/lib/data";
import Reveal from "../ui/Reveal";

export default function Programs() {
  return (
    <section id="programs" className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-gradient-to-b from-ink to-ink-800" />

      <div className="shell relative z-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="eyebrow mb-4">Training Pathways</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mx-auto max-w-2xl text-white">
              Programs built for your goals
            </h2>
          </Reveal>
        </div>

        {/* Program cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {programs.map((prog, i) => (
            <Reveal key={prog.name} delay={i * 0.06}>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-md">
                {/* Image */}
                <Image
                  src={prog.image}
                  alt={`${prog.name} training program`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Text content */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="mb-2 font-jakarta text-[0.65rem] font-medium uppercase tracking-[0.18em] text-gold/80">
                    {prog.tag}
                  </p>
                  <h3 className="font-display text-3xl font-light text-white">
                    {prog.name}
                  </h3>
                </div>

                {/* Hover border glow */}
                <div className="pointer-events-none absolute inset-0 border border-gold/0 transition-colors duration-500 group-hover:border-gold/40" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
