import Image from "next/image";
import { aboutImage, stats } from "@/lib/data";
import Reveal from "../ui/Reveal";
import Counter from "../ui/Counter";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-32 md:py-44">
      {/* Background texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink-800 to-ink" />
      <div className="noise-overlay absolute inset-0 opacity-[0.012]" />

      <div className="shell relative z-10">
        {/* Split layout: Image | Text */}
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left: Image */}
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src={aboutImage}
                alt="Luxury gym interior with black equipment and warm lighting"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>
          </Reveal>

          {/* Right: Text + Stats */}
          <div>
            <Reveal>
              <p className="eyebrow mb-5">Redefining Excellence</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-md mb-6 text-white">
                Redefining
                <br />
                Elite Fitness
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="lede mb-10">
                Aurum is a private members&apos; club where every detail—from the
                hand-selected Technogym equipment to the bespoke recovery
                protocols—is engineered for one outcome: measurable,
                undeniable progress. This is not a gym. It is a performance
                laboratory disguised as a sanctuary.
              </p>
            </Reveal>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-8 md:gap-12">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={0.3 + i * 0.08}>
                  <div className="group">
                    <div className="mb-2 font-display text-5xl font-light text-white md:text-6xl">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="font-sans text-sm font-medium uppercase tracking-wide text-white/50">
                      {stat.label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
