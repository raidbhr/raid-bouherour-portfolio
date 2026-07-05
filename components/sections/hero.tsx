"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download, FolderOpen, FlaskConical, Mail, ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export function Hero() {
  const { dict } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-obsidian pt-24"
    >
      {/* Cinematic backdrop: strata, contour lines, golden atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 contour-bg animate-drift" />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.35]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <path
              key={i}
              d={`M -100 ${120 + i * 78} C 300 ${80 + i * 78}, 700 ${180 + i * 78}, 1000 ${100 + i * 78} S 1600 ${140 + i * 78}, 1700 ${110 + i * 78}`}
              stroke={i % 3 === 0 ? "#C9A227" : "#3A3A3E"}
              strokeWidth={i % 3 === 0 ? 1.2 : 0.6}
              fill="none"
              opacity={0.5}
            />
          ))}
        </svg>
        {/* Golden atmospheric glow, right side, behind portrait */}
        <div className="absolute -right-40 top-1/4 h-[560px] w-[560px] rounded-full bg-gold/20 blur-[140px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/20 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-8">
        {/* Left: identity */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="mb-5 font-mono text-xs uppercase tracking-[0.35em] text-gold-light"
          >
            {dict.hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-5xl italic leading-[1.05] text-ivory sm:text-6xl lg:text-7xl"
          >
            {dict.hero.name}
          </motion.h1>

          <motion.div variants={item} className="mt-6 flex flex-wrap gap-x-3 gap-y-2">
            {dict.hero.roles.map((role, i) => (
              <span
                key={role}
                className="font-body text-sm text-stone after:mx-3 after:text-gold/40 after:content-['·'] last:after:content-none sm:text-base"
              >
                {role}
              </span>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
            <a
              href="/cv-raid-bouherour.pdf"
              download
              className="group flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 font-body text-sm font-semibold text-obsidian shadow-gold transition-transform duration-300 hover:scale-[1.03]"
            >
              <Download size={16} /> {dict.hero.cta1}
            </a>
            <Link
              href="/projects"
              className="flex items-center gap-2 rounded-full border border-line px-6 py-3 font-body text-sm font-medium text-ivory transition-colors duration-300 hover:border-gold/50 hover:text-gold-light"
            >
              <FolderOpen size={16} /> {dict.hero.cta2}
            </Link>
            <Link
              href="/research"
              className="flex items-center gap-2 rounded-full border border-line px-6 py-3 font-body text-sm font-medium text-ivory transition-colors duration-300 hover:border-gold/50 hover:text-gold-light"
            >
              <FlaskConical size={16} /> {dict.hero.cta3}
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-full border border-line px-6 py-3 font-body text-sm font-medium text-ivory transition-colors duration-300 hover:border-gold/50 hover:text-gold-light"
            >
              <Mail size={16} /> {dict.hero.cta4}
            </Link>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            variants={item}
            className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4"
          >
            {dict.hero.stats.map((stat) => (
              <div key={stat.label} className="glass px-4 py-4 text-center sm:text-left">
                <p className="font-display text-lg text-gold-light sm:text-xl">{stat.value}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-stone">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: portrait blending into cinematic composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="relative mx-auto hidden aspect-[3/4] w-full max-w-md lg:block"
        >
          {/*
            PLACEHOLDER — swap the backgroundImage below for your real portrait:
            1. Add your photo to /public/images/portrait.jpg (min 1200x1600px,
               ideally already color-graded dark/gold to match the theme)
            2. Replace the gradient-only backgroundImage with:
               "radial-gradient(circle at 50% 30%, rgba(201,162,39,0.18), transparent 60%), url('/images/portrait.jpg')"
            The maskImage fade at the bottom is what makes the portrait blend
            into the background — keep it when you swap the image in.
          */}
          <div
            className="h-full w-full rounded-xl2 border border-line bg-cover bg-center shadow-glass"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 25%, rgba(201,162,39,0.22), transparent 55%), linear-gradient(160deg, #1B1B1F 0%, #131316 55%, #0A0A0B 100%)",
              maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
            }}
          >
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-mono text-[11px] uppercase tracking-widest text-stone/50">
                Portrait — add /public/images/portrait.jpg
              </span>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-xl2 ring-1 ring-inset ring-gold/10" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone">
          {dict.hero.scroll}
        </span>
        <ChevronDown size={16} className="animate-bounce text-gold-light" />
      </motion.div>
    </section>
  );
}
