import { features } from "@/lib/data";
import Reveal from "../ui/Reveal";

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-ink-600" />
      <div className="noise-overlay absolute inset-0 opacity-[0.01]" />

      {/* Floating gradient blobs */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 animate-floatBlob rounded-full bg-gold/5 blur-3xl" />

      <div className="shell relative z-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="eyebrow mb-4">The Aurum Difference</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mx-auto max-w-3xl text-white">
              Why the world&apos;s most demanding athletes choose Aurum
            </h2>
          </Reveal>
        </div>

        {/* Feature cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feat, i) => (
            <Reveal key={feat.title} delay={i * 0.08}>
              <div className="glass group relative overflow-hidden rounded-md p-8 transition-all duration-700 hover:border-gold/30 hover:shadow-[0_0_50px_-12px_rgba(212,175,55,0.3)]">
                {/* Icon */}
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold/20 to-gold/5">
                  <feat.icon className="h-6 w-6 text-gold" strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3 className="mb-3 font-display text-2xl font-light text-white">
                  {feat.title}
                </h3>

                {/* Copy */}
                <p className="text-sm leading-relaxed text-white/60">
                  {feat.copy}
                </p>

                {/* Hover glow */}
                <div className="absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-gold/10 blur-2xl opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
