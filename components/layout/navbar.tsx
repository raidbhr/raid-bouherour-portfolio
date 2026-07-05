"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Languages } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { dict, locale, toggleLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#about", label: dict.nav.about },
    { href: "/#education", label: dict.nav.education },
    { href: "/#skills", label: dict.nav.skills },
    { href: "/research", label: dict.nav.research },
    { href: "/resources", label: dict.nav.resources },
    { href: "/projects", label: dict.nav.projects },
    { href: "/blog", label: dict.nav.blog },
    { href: "/gallery", label: dict.nav.gallery },
    { href: "/contact", label: dict.nav.contact },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 transition-all duration-500 sm:px-8",
          scrolled ? "glass shadow-glass py-2.5" : "bg-transparent py-1"
        )}
      >
        <Link href="/" className="font-display text-lg tracking-wide text-ivory">
          Raid<span className="text-gold-gradient">.B</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[13px] font-medium tracking-wide text-stone transition-colors duration-300 hover:text-gold-light"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleLocale}
            aria-label="Toggle language"
            className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-stone transition-colors duration-300 hover:border-gold/50 hover:text-gold-light"
          >
            <Languages size={13} />
            {locale === "en" ? "AR" : "EN"}
          </button>
          <button
            className="text-ivory lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-4 mt-2 flex flex-col gap-1 rounded-2xl glass p-4 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 font-body text-sm text-ivory/90 transition-colors hover:bg-white/5 hover:text-gold-light"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
