import Image from "next/image";
import { coaches } from "@/lib/data";
import { Instagram } from "lucide-react";
import Reveal from "../ui/Reveal";
import Magnetic from "../ui/Magnetic";

export default function Trainers() {
  return (
    <section id="coaches" className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-ink-600" />
      <div className="noise-overlay absolute inset-0 opacity-[0.01]" />

      <div className="shell relative z-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="eyebrow mb-4">Meet the Team</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mx-auto max-w-2xl text-white">
              World-class coaches, your private advantage
            </h2>
          </Reveal>
        </div>

        {/* Coach cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {coaches.map((coach, i) => (
            <Reveal key={coach.name} delay={i * 0.08}>
              <div className="glass group relative overflow-hidden rounded-md">
                {/* Portrait */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={coach.image}
                    alt={`${coach.name}, ${coach.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />

                  {/* Instagram overlay on hover */}
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/60 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                    <a
                      href="#"
                      aria-label={`View ${coach.name} on Instagram`}
                      className="grid h-14 w-14 place-items-center rounded-full border border-gold/50 bg-gold/10 transition-transform hover:scale-110"
                    >
                      <Instagram className="h-6 w-6 text-gold" strokeWidth={1.8} />
                    </a>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="mb-1 font-display text-2xl font-light text-white">
                    {coach.name}
                  </h3>
                  <p className="mb-2 text-sm font-medium text-gold/90">
                    {coach.role}
                  </p>
                  <p className="text-xs text-white/50">{coach.exp}</p>

                  <Magnetic strength={0.25} className="mt-5">
                    <button className="btn-ghost w-full py-3 text-[0.7rem]">
                      Book Session
                    </button>
                  </Magnetic>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
