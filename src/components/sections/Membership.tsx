import { tiers } from "@/lib/data";
import { Check } from "lucide-react";
import Reveal from "../ui/Reveal";
import Magnetic from "../ui/Magnetic";

export default function Membership() {
  return (
    <section id="membership" className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-800 via-ink to-ink-800" />
      <div className="noise-overlay absolute inset-0 opacity-[0.012]" />

      {/* Floating gradient */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-floatBlob rounded-full bg-gold/8 blur-3xl" />

      <div className="shell relative z-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="eyebrow mb-4">Membership Tiers</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mx-auto max-w-3xl text-white">
              Choose your commitment to excellence
            </h2>
          </Reveal>
        </div>

        {/* Tier cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.1}>
              <div
                className={`glass group relative overflow-hidden rounded-md p-8 transition-all duration-700 ${
                  tier.featured
                    ? "scale-105 border-gold/40 shadow-[0_0_60px_-12px_rgba(212,175,55,0.4)]"
                    : "hover:border-gold/20"
                }`}
              >
                {/* Featured badge */}
                {tier.featured && (
                  <div className="absolute right-6 top-6">
                    <span className="inline-block rounded-full bg-gold px-3 py-1 font-jakarta text-[0.6rem] font-bold uppercase tracking-[0.15em] text-ink">
                      Elite Choice
                    </span>
                  </div>
                )}

                {/* Tier name */}
                <h3 className="mb-2 font-display text-3xl font-light text-white">
                  {tier.name}
                </h3>

                {/* Price */}
                <div className="mb-4 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-light text-white">
                    {tier.price}
                  </span>
                  <span className="text-sm text-white/50">{tier.cadence}</span>
                </div>

                {/* Blurb */}
                <p className="mb-8 text-sm leading-relaxed text-white/60">
                  {tier.blurb}
                </p>

                {/* Perks */}
                <ul className="mb-8 space-y-3">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" strokeWidth={2.5} />
                      <span className="text-sm text-white/70">{perk}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Magnetic strength={0.3}>
                  <button
                    className={
                      tier.featured
                        ? "btn-gold w-full"
                        : "btn-ghost w-full"
                    }
                  >
                    Become a Member
                  </button>
                </Magnetic>

                {/* Hover glow */}
                {!tier.featured && (
                  <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-gold/10 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
