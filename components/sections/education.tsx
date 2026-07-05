"use client";

import { useLanguage } from "@/lib/i18n/language-provider";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function Education() {
  const { dict } = useLanguage();

  return (
    <section id="education" className="relative bg-charcoal/40 px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-light">
            {dict.education.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl italic text-ivory sm:text-5xl">
            {dict.education.title}
          </h2>
          <p className="mt-3 max-w-lg font-body text-sm text-stone">{dict.education.subtitle}</p>
        </ScrollReveal>

        <div className="relative mt-16">
          {/* Vertical core line */}
          <div className="absolute inset-y-0 start-[2.6rem] w-px bg-gradient-to-b from-gold/60 via-line to-transparent sm:start-[3.4rem]" />

          <div className="flex flex-col gap-10">
            {dict.education.items.map((entry, i) => (
              <ScrollReveal key={entry.title} delay={i * 100}>
                <div className="relative flex gap-6 sm:gap-10">
                  <div className="flex w-[5.2rem] flex-shrink-0 flex-col items-end pt-1 sm:w-[6.8rem]">
                    <span className="font-mono text-[11px] text-gold-dim">{entry.depth}</span>
                    <span className="relative mt-2 h-3 w-3 rounded-full border-2 border-gold bg-obsidian" />
                  </div>
                  <div className="glass w-full rounded-xl2 p-6 shadow-glass">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-gold-light">
                        {entry.year}
                      </span>
                      <span className="rounded-full border border-gold/30 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-gold-light">
                        {entry.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl text-ivory">{entry.title}</h3>
                    <p className="mt-1 font-body text-sm text-stone">{entry.subtitle}</p>
                    <p className="mt-3 font-body text-sm leading-relaxed text-ivory/70">
                      {entry.detail}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal delay={200}>
          <div className="mt-14 rounded-xl2 border border-line bg-surface/40 p-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-gold-light">
              {dict.education.interestsLabel}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {dict.education.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-line px-4 py-1.5 font-body text-xs text-ivory/80 transition-colors duration-300 hover:border-gold/40 hover:text-gold-light"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
