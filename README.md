# Raid Bouherour — Personal Brand Platform

A premium, bilingual (EN/AR) personal website built with Next.js 14 (App
Router), TypeScript, Tailwind CSS, and Framer Motion. Luxury black/gold
theme, glassmorphism, cinematic hero, and a content architecture designed
to grow for years without redesigning anything.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + `tailwindcss-animate` + `@tailwindcss/typography`
- Framer Motion for entrance/scroll animation
- MDX (`next-mdx-remote`) for blog posts
- `react-hook-form` + `zod` for the contact form
- Lucide Icons

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The dev server needs internet access once
(to fetch Fraunces / Manrope / JetBrains Mono / Amiri / IBM Plex Sans
Arabic from Google Fonts on first build) — after that they're cached
locally by `next/font`.

```bash
npm run build   # production build
npm run start   # run the production build
```

Deploy target: Vercel (zero-config for this stack) or any Node host.

## Before you launch

1. **Portrait** — add your photo to `/public/images/portrait.jpg` and
   follow the comment in `components/sections/hero.tsx` to wire it in.
2. **CV** — drop your PDF at `/public/cv-raid-bouherour.pdf` (the Download
   CV button already points here).
3. **Contact details** — update the email / WhatsApp / socials in
   `app/contact/page.tsx` and `components/layout/footer.tsx`.
4. **Contact form backend** — `components/contact/contact-form.tsx` has a
   placeholder submit handler. Wire it to an API route, Formspree, Resend,
   or your email provider of choice.
5. **Metadata** — update `metadataBase` and Open Graph info in
   `app/layout.tsx` once the domain is live, and add an OG image.
6. **Analytics** — add your analytics snippet in `app/layout.tsx` if wanted.

## How content is organized (this is the part that scales)

Every growable section reads from a plain TypeScript data file — add an
object, the UI updates automatically. No component code needs to change.

| Section              | Data file                          | Add new items by...                                    |
|----------------------|-------------------------------------|---------------------------------------------------------|
| Research Center       | `lib/content/research.ts`          | Adding to `researchArticles[]`, or a new category in `researchCategories[]` |
| Resources / Learning  | `lib/content/resources.ts`         | Adding to `resources[]`                                 |
| Projects              | `lib/content/projects.ts`          | Adding to `projects[]`                                  |
| Blog                  | `lib/content/blog.ts` + `content/blog/*.mdx` | Add a metadata object **and** a matching `.mdx` file |
| Gallery               | `lib/content/gallery.ts`           | Adding to `galleryItems[]`, or a new category            |

### Adding a blog post

1. Create `content/blog/your-slug.mdx` with your Markdown/MDX content.
2. Add a matching entry to `blogPosts` in `lib/content/blog.ts`.
3. It automatically appears in the list, gets a detail page at
   `/blog/your-slug`, is included in the sitemap, and shows up in
   "Related Articles" for other posts sharing its `category`.

### Adding a research article

`lib/content/research.ts` includes a `ResearchArticle` type that already
supports tags, PDF/video/formula flags, and category linkage. Once you're
ready to publish full article pages, add a `/research/[slug]/page.tsx`
that reads from `researchArticles` the same way `blog/[slug]` reads from
`blogPosts` — the data shape is already there.

### Planned future routes (structure is ready for these)

- `/research/[slug]` — full article view (images, PDF, references, video,
  tables, formulas, comments)
- `/dashboard` and `/admin` — private content-management views, once you
  want to edit content without touching code directly
- `/courses`, `/certificates`, `/downloads`, `/maps` — follow the same
  "data file + page" pattern used throughout this project

## Internationalization

Language switching is instant (no page reload, no route change) via
`lib/i18n/language-provider.tsx`. All UI copy lives in
`lib/i18n/dictionaries.ts` under `en` and `ar` — edit there, not in
components. Arabic automatically gets `dir="rtl"` and swaps to the
Amiri / IBM Plex Sans Arabic type pair.

## Design tokens

Colors, fonts, and radii are centralized in `tailwind.config.ts` and
`app/globals.css` (see `.glass`, `.contour-bg`, `.divider-contour`,
`.text-gold-gradient`). Change the palette in one place and it propagates
everywhere.

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (see `app/globals.css`).
- All interactive elements are real `<button>` / `<a>` tags with visible
  focus states inherited from Tailwind defaults.
- Images should use `next/image` once real photos are added, for
  automatic optimization.
