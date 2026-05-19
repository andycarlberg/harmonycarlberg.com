export interface Project {
  slug: string;
  title: string;
  year: number;
}

export const projects: Project[] = [
  { slug: "corporate-workspace", title: "Corporate Workspace", year: 2024 },
  { slug: "k12-virtual-school", title: "K-12 Virtual School", year: 2023 },
  { slug: "all-day-cafe", title: "All Day Cafe", year: 2023 },
  { slug: "edspaces-booth", title: "EdSpaces Booth", year: 2023 },
  { slug: "financial-tech-hq", title: "Financial Tech HQ", year: 2016 },
];

export function getProjectNav(currentSlug: string) {
  const sorted = [...projects].sort((a, b) => b.year - a.year);
  const index = sorted.findIndex((p) => p.slug === currentSlug);

  if (index === -1) return { prev: null, next: null };

  const prev = sorted[(index - 1 + sorted.length) % sorted.length];
  const next = sorted[(index + 1) % sorted.length];

  return { prev, next };
}
