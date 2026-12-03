export const CATEGORIES = ['Product', 'Web Development', 'iOS App', 'Data / AI', 'IoT'] as const;
export type Category = (typeof CATEGORIES)[number];

export const slugifyCategory = (c: string) =>
  c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
