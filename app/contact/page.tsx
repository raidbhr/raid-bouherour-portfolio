"use client";

import { Mail, Send, Facebook, Instagram, Linkedin, MessageCircle, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ContactForm } from "@/components/contact/contact-form";

const socials = [
  { icon: Mail, label: "Email", href: "mailto:raid.bouherour@example.com", value: "raid.bouherour@example.com" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/213000000000", value: "+213 00 00 00 00" },
  { icon: Send, label: "Telegram", href: "https://t.me/raidbouherour", value: "@raidbouherour" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com", value: "/in/raidbouherour" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com", value: "@raid.bouherour" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com", value: "Raid Bouherour" },
];

export default function ContactPage() {
  const { dict } = useLanguage();

  return (
    <div className="min-h-screen bg-obsidian px-6 pb-28 pt-36 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-light">
            {dict.contact.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl italic text-ivory sm:text-5xl">
            {dict.contact.title}
          </h1>
          <p className="mt-3 max-w-xl font-body text-sm text-stone">{dict.contact.subtitle}</p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr]">
          <ScrollReveal>
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {socials.map(({ icon: Icon, label, href, value }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl2 border border-line bg-surface/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/30 hover:shadow-gold"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/5 text-gold-light">
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-body text-xs text-stone">{label}</p>
                      <p className="truncate font-body text-sm text-ivory">{value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-2 rounded-xl2 border border-line bg-surface/40 p-4">
                <MapPin size={16} className="text-gold-light" />
                <span className="font-body text-sm text-ivory">
                  {dict.contact.locationLabel}: {dict.contact.location}
                </span>
              </div>

              <div className="overflow-hidden rounded-xl2 border border-line">
                <iframe
                  title="Mila, Algeria map"
                  src="https://www.google.com/maps?q=Mila,Algeria&output=embed"
                  className="h-64 w-full grayscale invert-[0.92] contrast-[1.1] sm:h-72"
                  loading="lazy"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="rounded-xl2 border border-line bg-surface/40 p-6 sm:p-8">
              <ContactForm />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
