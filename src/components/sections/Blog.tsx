import Image from "next/image";
import { posts } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal";

export default function Blog() {
  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div className="absolute inset-0 bg-gradient-to-b from-ink to-ink-800" />

      <div className="shell relative z-10">
        <div className="mb-16 text-center">
          <Reveal>
            <p className="eyebrow mb-4">Knowledge</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display-lg mx-auto max-w-2xl text-white">
              Insights from the science of performance
            </h2>
          </Reveal>
        </div>

        {/* Blog cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.1}>
              <article className="glass group overflow-hidden rounded-md transition-all duration-700 hover:border-gold/30">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-3 text-xs">
                    <span className="font-jakarta font-semibold uppercase tracking-wide text-gold/90">
                      {post.category}
                    </span>
                    <span className="text-white/40">•</span>
                    <span className="text-white/50">{post.date}</span>
                  </div>

                  <h3 className="mb-4 font-display text-xl font-light leading-snug text-white">
                    {post.title}
                  </h3>

                  <a
                    href="#"
                    className="inline-flex items-center gap-2 font-sans text-sm font-medium text-gold/90 transition-all hover:gap-3 hover:text-gold"
                  >
                    Read Article
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
