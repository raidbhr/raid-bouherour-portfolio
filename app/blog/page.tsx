"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { blogPosts } from "@/lib/content/blog";
import { Newsletter } from "@/components/blog/newsletter";

export default function BlogPage() {
  const { dict, locale } = useLanguage();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return blogPosts.filter((post) => {
      const title = locale === "en" ? post.titleEn : post.titleAr;
      return title.toLowerCase().includes(query.toLowerCase());
    });
  }, [query, locale]);

  return (
    <div className="min-h-screen bg-obsidian px-6 pb-28 pt-36 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-light">
            {dict.blog.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl italic text-ivory sm:text-5xl">
            {dict.blog.title}
          </h1>
          <p className="mt-3 max-w-xl font-body text-sm text-stone">{dict.blog.subtitle}</p>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="mt-8 flex items-center gap-3 rounded-full border border-line bg-surface/40 px-5 py-3">
            <Search size={16} className="text-stone" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.blog.searchPlaceholder}
              className="w-full bg-transparent font-body text-sm text-ivory placeholder:text-stone/60 focus:outline-none"
            />
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-5">
          {filtered.map((post, i) => (
            <ScrollReveal key={post.slug} delay={i * 60}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between gap-4 rounded-xl2 border border-line bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-gold sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-gold/30 px-3 py-1 font-mono text-[10px] uppercase text-gold-light">
                      {post.category}
                    </span>
                    <span className="font-mono text-[11px] text-stone">{post.date}</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl text-ivory">
                    {locale === "en" ? post.titleEn : post.titleAr}
                  </h2>
                  <p className="mt-2 max-w-xl font-body text-sm text-stone">
                    {locale === "en" ? post.excerptEn : post.excerptAr}
                  </p>
                </div>
                <ArrowUpRight
                  className="shrink-0 text-gold-light transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={20}
                />
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-16">
          <Newsletter />
        </div>
      </div>
    </div>
  );
}
