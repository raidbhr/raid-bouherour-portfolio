export type Project = {
  slug: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  image: string;
  stack: string[];
  status: "Live" | "In Progress" | "Concept" | "Archived";
  github?: string;
  demo?: string;
};

// No projects published yet — this is the exact shape a new entry should
// follow. The /projects page automatically renders cards for anything here.
export const projects: Project[] = [];
