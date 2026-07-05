"use client";

import { Github, ExternalLink, Hammer } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { projects } from "@/lib/content/projects";

export default function ProjectsPage() {
  const { dict } = useLanguage();

  return (
    <div className="min-h-screen bg-obsidian px-6 pb-28 pt-36 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-light">
            {dict.projects.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl italic text-ivory sm:text-5xl">
            {dict.projects.title}
          </h1>
          <p className="mt-3 max-w-xl font-body text-sm text-stone">{dict.projects.subtitle}</p>
        </ScrollReveal>

        {projects.length === 0 ? (
          <ScrollReveal delay={100}>
            <div className="mt-16 flex flex-col items-center rounded-xl2 border border-dashed border-line px-8 py-20 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/5 text-gold-light">
                <Hammer size={22} />
              </div>
              <h2 className="mt-6 font-display text-2xl text-ivory">
                {dict.projects.emptyTitle}
              </h2>
              <p className="mt-3 max-w-md font-body text-sm text-stone">
                {dict.projects.emptyText}
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <div
                key={p.slug}
                className="group overflow-hidden rounded-xl2 border border-line bg-surface/40 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-gold"
              >
                <div className="aspect-video w-full bg-gradient-to-br from-surface to-obsidian" />
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg text-ivory">{p.titleEn}</h3>
                    <span className="rounded-full border border-gold/30 px-2.5 py-0.5 font-mono text-[10px] uppercase text-gold-light">
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-2 font-body text-sm text-stone">{p.descriptionEn}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-line px-2.5 py-0.5 font-mono text-[10px] text-stone"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-3">
                    {p.github && (
                      <a href={p.github} className="text-stone hover:text-gold-light">
                        <Github size={17} />
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} className="text-stone hover:text-gold-light">
                        <ExternalLink size={17} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
