import Image from "next/image";
import { appImage } from "@/lib/data";
import { Smartphone, Activity, Salad, TrendingUp, Video, Calendar } from "lucide-react";
import Reveal from "../ui/Reveal";

const features = [
  { icon: Activity, label: "Workout Plans" },
  { icon: Salad, label: "Nutrition" },
  { icon: TrendingUp, label: "Progress Tracking" },
  { icon: Video, label: "Live Coaching" },
  { icon: Calendar, label: "Bookings" },
];

export default function MobileApp() {
  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-ink-600" />
      <div className="noise-overlay absolute inset-0 opacity-[0.01]" />

      <div className="shell relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left: Text */}
          <div>
            <Reveal>
              <p className="eyebrow mb-5">The Aurum App</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-md mb-6 text-white">
                Your coach, your data, everywhere you go
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="lede mb-10">
                Sync your biometrics, book sessions, track your progress, and
                connect with your coach—all from your phone. Your performance
                lab, in your pocket.
              </p>
            </Reveal>

            {/* Feature list */}
            <Reveal delay={0.3}>
              <ul className="mb-10 space-y-4">
                {features.map((feat) => (
                  <li key={feat.label} className="flex items-center gap-4">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-gold/10">
                      <feat.icon className="h-5 w-5 text-gold" strokeWidth={1.8} />
                    </div>
                    <span className="text-white/80">{feat.label}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Download buttons */}
            <Reveal delay={0.4}>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#"
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 transition-colors hover:border-gold/50"
                >
                  <Smartphone className="h-5 w-5 text-gold" />
                  <span className="font-sans text-sm font-medium text-white">
                    Download for iOS
                  </span>
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 transition-colors hover:border-gold/50"
                >
                  <Smartphone className="h-5 w-5 text-gold" />
                  <span className="font-sans text-sm font-medium text-white">
                    Download for Android
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: Phone mockup */}
          <Reveal delay={0.2}>
            <div className="relative mx-auto max-w-sm">
              <div className="relative aspect-[9/19] overflow-hidden rounded-[3rem] border-8 border-ink-800 shadow-2xl">
                <Image
                  src={appImage}
                  alt="Aurum Athletics mobile app interface"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Glow */}
              <div className="absolute inset-0 -z-10 rounded-[3rem] bg-gold/20 blur-3xl" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
