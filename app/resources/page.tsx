"use client";

import { useMemo, useState } from "react";
import { Search, FileText } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { resources } from "@/lib/content/resources";

export default function ResourcesPage() {
  const { dict } = useLanguage();
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return resources.filter((r) => {
      const matchesQuery = r.titleEn.toLowerCase().includes(query.toLowerCase());
      const matchesType = !activeType || r.type === activeType;
      return matchesQuery && matchesType;
    });
  }, [query, activeType]);

  return (
    <div className="min-h-screen bg-obsidian px-6 pb-28 pt-36 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-light">
            {dict.resources.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl italic text-ivory sm:text-5xl">
            {dict.resources.title}
          </h1>
          <p className="mt-3 max-w-xl font-body text-sm text-stone">{dict.resources.subtitle}</p>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="mt-8 flex items-center gap-3 rounded-full border border-line bg-surface/40 px-5 py-3">
            <Search size={16} className="text-stone" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.resources.searchPlaceholder}
              className="w-full bg-transparent font-body text-sm text-ivory placeholder:text-stone/60 focus:outline-none"
            />
          </div>
        </ScrollReveal>

        <div className="mt-8 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveType(null)}
            className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider ${
              !activeType ? "border-gold bg-gold/10 text-gold-light" : "border-line text-stone"
            }`}
          >
            All
          </button>
          {dict.resources.types.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                activeType === type
                  ? "border-gold bg-gold/10 text-gold-light"
                  : "border-line text-stone hover:border-gold/40 hover:text-gold-light"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="mt-12 rounded-xl2 border border-dashed border-line p-12 text-center">
          {filtered.length === 0 ? (
            <>
              <FileText className="mx-auto mb-4 text-stone" size={28} />
              <p className="font-body text-sm text-stone">
                The library is empty for now — lecture notes, books, and files will appear
                here the moment they&apos;re uploaded, fully searchable by title, type, and tag.
              </p>
            </>
          ) : (
            <div className="grid gap-4 text-start sm:grid-cols-2">
              {filtered.map((r) => (
                <div key={r.slug} className="rounded-xl2 border border-line p-5">
                  <h4 className="font-display text-lg text-ivory">{r.titleEn}</h4>
                  <p className="mt-1 font-mono text-[11px] uppercase text-gold-dim">{r.type}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
