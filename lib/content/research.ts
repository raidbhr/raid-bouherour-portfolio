export type ResearchCategory = {
  slug: string;
  icon: string; // lucide-react icon name
  en: string;
  ar: string;
  count: number; // published articles — starts at 0, update as content is added
};

// Add new disciplines or articles here — the Research Center grid and search
// read directly from this file, so no UI changes are needed to scale it.
export const researchCategories: ResearchCategory[] = [
  { slug: "mineralogy", icon: "Gem", en: "Mineralogy", ar: "علم المعادن", count: 0 },
  { slug: "petrology", icon: "Mountain", ar: "علم الصخور", en: "Petrology", count: 0 },
  { slug: "structural-geology", icon: "GitBranch", en: "Structural Geology", ar: "الجيولوجيا البنيوية", count: 0 },
  { slug: "sedimentology", icon: "Layers", en: "Sedimentology", ar: "علم الرسوبيات", count: 0 },
  { slug: "stratigraphy", icon: "AlignJustify", en: "Stratigraphy", ar: "علم الطباقية", count: 0 },
  { slug: "geochemistry", icon: "FlaskConical", en: "Geochemistry", ar: "الجيوكيمياء", count: 0 },
  { slug: "geophysics", icon: "Waves", en: "Geophysics", ar: "الجيوفيزياء", count: 0 },
  { slug: "hydrogeology", icon: "Droplets", en: "Hydrogeology", ar: "الهيدروجيولوجيا", count: 0 },
  { slug: "paleontology", icon: "Bone", en: "Paleontology", ar: "علم الأحافير", count: 0 },
  { slug: "petroleum-geology", icon: "Fuel", en: "Petroleum Geology", ar: "جيولوجيا البترول", count: 0 },
  { slug: "reservoir-engineering", icon: "Database", en: "Reservoir Engineering", ar: "هندسة المكامن", count: 0 },
  { slug: "drilling-engineering", icon: "Drill", en: "Drilling Engineering", ar: "هندسة الحفر", count: 0 },
  { slug: "production-engineering", icon: "Factory", en: "Production Engineering", ar: "هندسة الإنتاج", count: 0 },
  { slug: "formation-evaluation", icon: "SearchCheck", en: "Formation Evaluation", ar: "تقييم التكوينات", count: 0 },
  { slug: "well-logging", icon: "ScrollText", en: "Well Logging", ar: "تسجيل الآبار", count: 0 },
  { slug: "enhanced-oil-recovery", icon: "TrendingUp", en: "Enhanced Oil Recovery", ar: "الاسترجاع المحسن للنفط", count: 0 },
];

export type ResearchArticle = {
  slug: string;
  category: string; // matches ResearchCategory.slug
  titleEn: string;
  titleAr: string;
  excerptEn: string;
  excerptAr: string;
  tags: string[];
  date: string;
  hasPdf: boolean;
  hasVideo: boolean;
  hasFormulas: boolean;
};

// Empty for now — this is exactly the shape new articles should follow.
// Each article page (to be generated at /research/[slug]) will support
// images, PDF downloads, references, embedded video, tables, and LaTeX-style
// formulas, plus tag/category filtering and comments.
export const researchArticles: ResearchArticle[] = [];
