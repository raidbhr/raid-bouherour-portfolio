"use client";

import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { galleryCategories, galleryItems } from "@/lib/content/gallery";

export default function GalleryPage() {
  const { dict, locale } = useLanguage();
  const [active, setActive] = useState<string | null>(null);

  const filtered = galleryItems.filter((item) => !active || item.category === active);

  return (
    <div className="min-h-screen bg-obsidian px-6 pb-28 pt-36 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-light">
            {dict.gallery.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl italic text-ivory sm:text-5xl">
            {dict.gallery.title}
          </h1>
          <p className="mt-3 max-w-xl font-body text-sm text-stone">{dict.gallery.subtitle}</p>
        </ScrollReveal>

        <div className="mt-10 flex flex-wrap gap-2">
          <button
            onClick={() => setActive(null)}
            className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider ${
              !active ? "border-gold bg-gold/10 text-gold-light" : "border-line text-stone"
            }`}
          >
            All
          </button>
          {galleryCategories.map((cat) => (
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

        {filtered.length === 0 ? (
          <ScrollReveal delay={100}>
            <div className="mt-16 flex flex-col items-center rounded-xl2 border border-dashed border-line px-8 py-20 text-center">
              <ImageIcon className="text-stone" size={26} />
              <p className="mt-5 max-w-md font-body text-sm text-stone">
                No media uploaded yet in this category. Field trip photos, mineral samples,
                maps, and certificates will appear here as an interactive, filterable grid.
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="aspect-square overflow-hidden rounded-xl2 border border-line bg-surface/40"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
