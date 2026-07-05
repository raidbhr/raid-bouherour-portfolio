export type BlogMeta = {
  slug: string;
  titleEn: string;
  titleAr: string;
  excerptEn: string;
  excerptAr: string;
  category: string;
  tags: string[];
  date: string;
  coverImage?: string;
};

// Each entry corresponds to an .mdx file in /content/blog/[slug].mdx
// Add a new object here + a new .mdx file to publish a post — search,
// categories, and related-articles all derive from this list.
export const blogPosts: BlogMeta[] = [
  {
    slug: "reading-rock-layers-like-a-story",
    titleEn: "Reading Rock Layers Like a Story",
    titleAr: "قراءة الطبقات الصخرية كقصة",
    excerptEn: "Why stratigraphy is really just narrative structure written in stone — and how that changed how I study.",
    excerptAr: "لماذا الطباقية هي في جوهرها بنية سردية مكتوبة في الحجر — وكيف غيّر ذلك طريقة دراستي.",
    category: "Geology",
    tags: ["stratigraphy", "study-method", "field-notes"],
    date: "2026-05-12",
  },
];
