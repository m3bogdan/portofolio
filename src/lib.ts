import type { CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Experience = CollectionEntry<'experience'>;

/** A project gets its own page only if the Markdown body has content. */
export const hasPage = (p: Project) => Boolean(p.body?.trim());

/** Where the project title links to. */
export const projectHref = (p: Project) =>
  hasPage(p)
    ? `/projects/${p.id}/`
    : p.data.links?.github ?? p.data.links?.demo ?? p.data.links?.report ?? null;

export const isExternal = (href: string | null) => !!href && /^https?:\/\//.test(href);

/** Featured first, then newest first. */
export const sortProjects = (a: Project, b: Project) =>
  Number(b.data.featured) - Number(a.data.featured) ||
  b.data.date.getTime() - a.data.date.getTime();

const month = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' });
export const formatMonth = (d: Date) => month.format(d);

/** "2023-09" -> "Sep 2023", null -> "present" */
export const formatYm = (ym: string | null) =>
  ym ? month.format(new Date(`${ym}-01T00:00:00`)) : 'present';

/** Work before education, then current entries first, then newest start first. */
export const sortExperience = (a: Experience, b: Experience) =>
  Number(b.data.kind === 'work') - Number(a.data.kind === 'work') ||
  Number(b.data.end === null) - Number(a.data.end === null) ||
  b.data.start.localeCompare(a.data.start);

/**
 * The courses of an education entry (newest first), each with the published projects made for it
 * (projects with `education: <entry id>` and a matching `course:`).
 * Linked projects whose course isn't in the list come back as `other`.
 */
export const coursesWithProjects = (entry: Experience, projects: Project[]) => {
  const linked = projects
    .filter((p) => !p.data.draft && p.data.education?.id === entry.id)
    .sort(sortProjects);
  const names = new Set(entry.data.courses.map((c) => c.name));
  return {
    // Courses are written oldest first in the file; show the newest first.
    courses: [...entry.data.courses].reverse().map((c) => ({
      ...c,
      projects: linked.filter((p) => p.data.course === c.name),
    })),
    other: linked.filter((p) => !p.data.course || !names.has(p.data.course)),
  };
};
