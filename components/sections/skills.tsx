"use client";

import {
  Fuel,
  Mountain,
  Cpu,
  LineChart,
  Clapperboard,
  Megaphone,
  Languages,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ProgressBar } from "@/components/ui/progress-bar";

const icons: Record<string, LucideIcon> = {
  "Petroleum Engineering": Fuel,
  "هندسة البترول": Fuel,
  Geology: Mountain,
  الجيولوجيا: Mountain,
  "Digital Skills": Cpu,
  "المهارات الرقمية": Cpu,
  Trading: LineChart,
  التداول: LineChart,
  "Video Editing": Clapperboard,
  "مونتاج الفيديو": Clapperboard,
  "Digital Marketing": Megaphone,
  "التسويق الرقمي": Megaphone,
  Languages: Languages,
  اللغات: Languages,
  "Soft Skills": Sparkles,
  "المهارات الشخصية": Sparkles,
};

export function Skills() {
  const { dict } = useLanguage();

  return (
    <section id="skills" className="relative bg-obsidian px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-light">
            {dict.skills.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl italic text-ivory sm:text-5xl">
            {dict.skills.title}
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {dict.skills.categories.map((cat, i) => {
            const Icon = icons[cat.name] ?? Sparkles;
            return (
              <ScrollReveal key={cat.name} delay={(i % 2) * 80}>
                <div className="h-full rounded-xl2 border border-line bg-surface/40 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/5 text-gold-light">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-display text-lg text-ivory">{cat.name}</h3>
                  </div>
                  <div className="mt-5 flex flex-col gap-4">
                    {cat.items.map(([label, value]) => (
                      <ProgressBar key={label} label={label as string} value={value as number} />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
