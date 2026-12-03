/**
 * Shared shapes. Data files fill them, components render them, and neither
 * needs to know about the other.
 */
import type { ImageMetadata } from 'astro';

export type ContactKind = 'linkedin' | 'github' | 'email' | 'medium';

export interface Contact {
  kind: ContactKind;
  label: string;
  handle: string;
  url: string;
}

export interface Experience {
  organization: string;
  /** Logo in src/assets/logos/. `fill` lets it bleed to the tile edges (square, full-colour marks). */
  logo?: { src: ImageMetadata; fill?: boolean };
  role: string;
  /** Free-form period label, e.g. "Mar – Dec 2026". */
  period: string;
  location?: string;
  points: string[];
}

export type AwardType = 'scholarship' | 'competition';

export interface Award {
  type: AwardType;
  title: string;
  organization: string;
  /** Display date, e.g. "Nov 2026". */
  date: string;
  description: string;
  /** Optional internal or external link, e.g. the related project. */
  link?: { label: string; href: string };
}

export interface Post {
  title: string;
  url: string;
  /** ISO date string. */
  date: string;
  excerpt: string;
}

/** One tab in a FilterBar. */
export interface FilterOption {
  value: string;
  label: string;
  count: number;
}
