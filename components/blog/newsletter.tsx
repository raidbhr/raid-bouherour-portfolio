"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/language-provider";

export function Newsletter() {
  const { dict } = useLanguage();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="rounded-xl2 border border-line bg-surface/40 p-8 text-center">
      <h3 className="font-display text-2xl text-ivory">{dict.blog.newsletterTitle}</h3>
      <p className="mx-auto mt-2 max-w-sm font-body text-sm text-stone">
        {dict.blog.newsletterText}
      </p>
      {submitted ? (
        <p className="mt-5 font-mono text-xs uppercase tracking-widest text-gold-light">
          Subscribed — thank you.
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mx-auto mt-5 flex max-w-sm gap-2"
        >
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="w-full rounded-full border border-line bg-obsidian px-4 py-2.5 font-body text-sm text-ivory placeholder:text-stone/60 focus:border-gold/50 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-gold-gradient px-5 py-2.5 font-body text-sm font-semibold text-obsidian transition-transform duration-300 hover:scale-105"
          >
            {dict.blog.newsletterCta}
          </button>
        </form>
      )}
    </div>
  );
}
