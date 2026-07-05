export type Resource = {
  slug: string;
  titleEn: string;
  titleAr: string;
  type:
    | "Lecture Notes"
    | "Books"
    | "Summaries"
    | "PDF"
    | "PowerPoint"
    | "Mind Maps"
    | "University Files"
    | "Engineering Resources"
    | "Geology Resources"
    | "Petroleum Resources";
  fileSize?: string;
  downloadUrl?: string;
  tags: string[];
  date: string;
};

// Populate this array as files are added — the /resources page filters and
// searches this data automatically, so growth needs zero UI rework.
export const resources: Resource[] = [];

export const resourceTypes = [
  "Lecture Notes",
  "Books",
  "Summaries",
  "PDF",
  "PowerPoint",
  "Mind Maps",
  "University Files",
  "Engineering Resources",
  "Geology Resources",
  "Petroleum Resources",
] as const;
