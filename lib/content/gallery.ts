export type GalleryCategory = {
  slug: string;
  en: string;
  ar: string;
};

export const galleryCategories: GalleryCategory[] = [
  { slug: "university", en: "University", ar: "الجامعة" },
  { slug: "field-trips", en: "Field Trips", ar: "الرحلات الميدانية" },
  { slug: "minerals", en: "Minerals", ar: "المعادن" },
  { slug: "rocks", en: "Rocks", ar: "الصخور" },
  { slug: "maps", en: "Maps", ar: "الخرائط" },
  { slug: "research", en: "Research", ar: "البحث" },
  { slug: "certificates", en: "Certificates", ar: "الشهادات" },
  { slug: "events", en: "Events", ar: "الفعاليات" },
];

export type GalleryItem = {
  id: string;
  category: string;
  type: "photo" | "video";
  src: string;
  captionEn: string;
  captionAr: string;
};

// Empty for now — drop new items in as they're photographed / uploaded.
// The gallery grid and category filters read straight from this array.
export const galleryItems: GalleryItem[] = [];
