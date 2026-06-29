import Image from "next/image";
import { ctaImage } from "@/lib/data";
import Reveal from "../ui/Reveal";
import Magnetic from "../ui/Magnetic";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={ctaImage}
          alt="Elite training environment"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/80 to-ink/95" />
      </div>

      <div className="shell relative z-10 text-center">
        <Reveal>
          <h2 className="display-lg mx-auto mb-10 max-w-4xl text-white">
            Become the strongest version of yourself
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="lede mx-auto mb-12 max-w-2xl">
            Join the world&apos;s most demanding athletes. Membership applications
            are reviewed on a rolling basis.
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <Magnetic>
            <a href="#contact" className="btn-gold text-base">
              Apply for Membership
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
