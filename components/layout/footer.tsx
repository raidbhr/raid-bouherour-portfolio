"use client";

import Link from "next/link";
import { Mail, Linkedin, Instagram, Facebook, Send } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";

const socials = [
  { icon: Mail, href: "mailto:raid.bouherour@example.com", label: "Email" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Send, href: "https://t.me", label: "Telegram" },
];

export function Footer() {
  const { dict } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-obsidian px-6 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
        <Link href="/" className="font-display text-xl text-ivory">
          Raid<span className="text-gold-gradient">.B</span>
        </Link>
        <p className="max-w-md font-body text-sm text-stone">{dict.footer.tagline}</p>

        <div className="flex gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-stone transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold-light hover:shadow-gold"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <div className="divider-contour max-w-xs" />

        <p className="font-mono text-[11px] uppercase tracking-widest text-stone/70">
          © {year} Raid Bouherour — {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
