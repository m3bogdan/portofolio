import type { CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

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
