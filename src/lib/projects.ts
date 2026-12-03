import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, slugifyCategory } from '../data/categories';
import type { FilterOption } from '../types';

export type Project = CollectionEntry<'projects'>;

/** All projects in grid order. */
export async function getProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

/** One filter tab per category that has at least one project. */
export function getProjectFilters(projects: Project[]): FilterOption[] {
  return CATEGORIES.map((c) => ({
    value: slugifyCategory(c),
    label: c,
    count: projects.filter((p) => p.data.categories.includes(c)).length,
  })).filter((f) => f.count > 0);
}
