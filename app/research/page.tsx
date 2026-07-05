"use client";

import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import { Search } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { researchCategories, researchArticles } from "@/lib/content/research";

export default function ResearchPage() {
  const { dict, locale } = useLanguage();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(null);

  const filteredCategories = useMemo(() => {
    return researchCategories.filter((cat) => {
      const name = locale === "en" ? cat.en : cat.ar;
      const matchesQuery = name.toLowerCase().includes(query.toLowerCase());
      const matchesActive = !active || active === cat.slug;
      return matchesQuery && matchesActive;
    });
  }, [query, active, locale]);

  const visibleArticles = researchArticles.filter(
    (a) => !active || a.category === active
  );

  return (
    <div className="min-h-screen bg-obsidian px-6 pb-28 pt-36 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-light">
            {dict.research.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl italic text-ivory sm:text-5xl">
            {dict.research.title}
          </h1>
          <p className="mt-3 max-w-xl font-body text-sm text-stone">{dict.research.subtitle}</p>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="mt-8 flex items-center gap-3 rounded-full border border-line bg-surface/40 px-5 py-3">
            <Search size={16} className="text-stone" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.research.searchPlaceholder}
              className="w-full bg-transparent font-body text-sm text-ivory placeholder:text-stone/60 focus:outline-none"
            />
          </div>
        </ScrollReveal>

        <div className="mt-10 flex flex-wrap gap-2">
          <button
            onClick={() => setActive(null)}
            className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              !active
                ? "border-gold bg-gold/10 text-gold-light"
                : "border-line text-stone hover:border-gold/40 hover:text-gold-light"
            }`}
          >
            All
          </button>
          {researchCategories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActive(cat.slug)}
              className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                active === cat.slug
                  ? "border-gold bg-gold/10 text-gold-light"
                  : "border-line text-stone hover:border-gold/40 hover:text-gold-light"
              }`}
            >
              {locale === "en" ? cat.en : cat.ar}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCategories.map((cat, i) => {
            const Icon = (Icons as any)[cat.icon] ?? Icons.FlaskConical;
            return (
              <ScrollReveal key={cat.slug} delay={i * 40}>
                <button
                  onClick={() => setActive(cat.slug)}
                  className="group w-full rounded-xl2 border border-line bg-surface/40 p-5 text-start transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-gold"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/5 text-gold-light">
                    <Icon size={17} />
                  </div>
                  <h3 className="mt-4 font-display text-base text-ivory">
                    {locale === "en" ? cat.en : cat.ar}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-stone">
                    {cat.count} {dict.research.count}
                  </p>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-14 rounded-xl2 border border-dashed border-line p-10 text-center">
          {visibleArticles.length === 0 ? (
            <p className="font-body text-sm text-stone">{dict.research.empty}</p>
          ) : (
            <div className="grid gap-4 text-start sm:grid-cols-2">
              {visibleArticles.map((article) => (
                <div key={article.slug} className="rounded-xl2 border border-line p-5">
                  <h4 className="font-display text-lg text-ivory">
                    {locale === "en" ? article.titleEn : article.titleAr}
                  </h4>
                  <p className="mt-2 font-body text-sm text-stone">
                    {locale === "en" ? article.excerptEn : article.excerptAr}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
