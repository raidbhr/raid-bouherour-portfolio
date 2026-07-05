"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Send } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().min(2, "Please add a subject"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const { dict } = useLanguage();
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    // Wire this up to your API route, form service, or email provider.
    await new Promise((r) => setTimeout(r, 700));
    setSent(true);
    reset();
  };

  if (sent) {
    return (
      <div className="rounded-xl2 border border-gold/30 bg-gold/5 p-8 text-center">
        <p className="font-display text-xl text-gold-light">Message sent.</p>
        <p className="mt-2 font-body text-sm text-stone">{dict.contact.formNote}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <input
            {...register("name")}
            placeholder={dict.contact.formName}
            className="w-full rounded-xl border border-line bg-surface/40 px-4 py-3 font-body text-sm text-ivory placeholder:text-stone/60 focus:border-gold/50 focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
        </div>
        <div>
          <input
            {...register("email")}
            placeholder={dict.contact.formEmail}
            className="w-full rounded-xl border border-line bg-surface/40 px-4 py-3 font-body text-sm text-ivory placeholder:text-stone/60 focus:border-gold/50 focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <input
          {...register("subject")}
          placeholder={dict.contact.formSubject}
          className="w-full rounded-xl border border-line bg-surface/40 px-4 py-3 font-body text-sm text-ivory placeholder:text-stone/60 focus:border-gold/50 focus:outline-none"
        />
        {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>}
      </div>
      <div>
        <textarea
          {...register("message")}
          rows={5}
          placeholder={dict.contact.formMessage}
          className="w-full resize-none rounded-xl border border-line bg-surface/40 px-4 py-3 font-body text-sm text-ivory placeholder:text-stone/60 focus:border-gold/50 focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 flex items-center justify-center gap-2 self-start rounded-full bg-gold-gradient px-7 py-3 font-body text-sm font-semibold text-obsidian shadow-gold transition-transform duration-300 hover:scale-[1.03] disabled:opacity-60"
      >
        <Send size={15} /> {dict.contact.formSubmit}
      </button>
      <p className="font-mono text-[11px] text-stone">{dict.contact.formNote}</p>
    </form>
  );
}
