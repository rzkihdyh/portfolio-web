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

/* ---------------------------------------------------------------- */
/* Social page (/social)                                             */
/* ---------------------------------------------------------------- */

/** Organisational & leadership work vs. projects and volunteering. */
export type SocialKind = 'leadership' | 'project';

/** Where an initiative sits in the "show up → listen → build" thread. */
export type SocialStage = 'show-up' | 'listen' | 'build';

export interface SocialPhoto {
  src: ImageMetadata;
  alt: string;
  caption?: string;
}

export interface SocialEntry {
  /** Also the anchor id on the page. */
  id: string;
  kind: SocialKind;
  stage: SocialStage;
  title: string;
  subtitle?: string;
  org: string;
  role: string;
  date: string;
  /** One or two sentences for the collapsed card. */
  summary: string;
  /** Short titled paragraphs: context, problem, what we did. */
  story: { heading: string; body: string }[];
  contributions: string[];
  impact: string;
  tags: string[];
  photos?: SocialPhoto[];
  video?: { id: string; title: string; cover: ImageMetadata };
  links?: { label: string; url: string }[];
}

/* ---------------------------------------------------------------- */
/* Navigation                                                        */
/* ---------------------------------------------------------------- */

export interface NavLink {
  label: string;
  href: string;
  /** Section id on the current page; drives the active-section dot. */
  id?: string;
}

export interface NavOptions {
  /** Replace the default links, e.g. on a standalone page with its own sections. */
  links?: NavLink[];
  /** Small italic label after the name, e.g. "social". */
  brandSuffix?: string;
  brandHref?: string;
  /** The outlined pill at the end. Defaults to the resume. */
  cta?: { label: string; href: string; external?: boolean; arrow?: string };
}
