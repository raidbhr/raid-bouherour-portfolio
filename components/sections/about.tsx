"use client";

import { useLanguage } from "@/lib/i18n/language-provider";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function About() {
  const { dict } = useLanguage();

  return (
    <section id="about" className="relative bg-obsidian px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-light">
            {dict.about.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl italic text-ivory sm:text-5xl">
            {dict.about.title}
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dict.about.items.map((entry, i) => (
            <ScrollReveal key={entry.label} delay={i * 60}>
              <div className="group relative h-full rounded-xl2 border border-line bg-surface/40 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/30 hover:shadow-gold">
                <span className="font-mono text-[11px] uppercase tracking-widest text-gold-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-xl text-ivory">{entry.label}</h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-stone">{entry.text}</p>
                <div className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/0 to-transparent transition-all duration-500 group-hover:via-gold/50" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
