import Image from "next/image";
import { galleryImages } from "@/lib/data";
import Reveal from "../ui/Reveal";

export default function Gallery() {
  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-800 via-ink to-ink-800" />

      <div className="shell relative z-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="eyebrow mb-4">Inside Aurum</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mx-auto max-w-2xl text-white">
              A glimpse into the experience
            </h2>
          </Reveal>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
          {galleryImages.map((img, i) => (
            <Reveal key={img} delay={i * 0.05} className="mb-4 break-inside-avoid">
              <div className="group relative overflow-hidden rounded-md">
                <Image
                  src={img}
                  alt={`Aurum Athletics gallery image ${i + 1}`}
                  width={800}
                  height={600}
                  className="w-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 border border-gold/0 transition-colors duration-500 group-hover:border-gold/30" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
