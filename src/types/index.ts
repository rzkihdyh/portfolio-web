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
/* Social site (/social and /social/<id>/)                           */
/* ---------------------------------------------------------------- */

/** Width of a tile in the /social photo grid (six columns). */
export type SocialTileSize = 'half' | 'third' | 'twothird' | 'full';

export interface SocialPhoto {
  src: ImageMetadata;
  alt: string;
  caption?: string;
  /** CSS object-position for crops, e.g. "50% 80%". */
  position?: string;
}

/** One step in the "My journey" timeline on /social. */
export interface SocialJourneyStep {
  period: string;
  role: string;
  org: string;
  /** Supports `==highlight==`. */
  text: string;
  /** Ids of entries in socialEntries to link to. */
  stories: string[];
}

export interface SocialQuote {
  text: string;
  by: string;
  /** Extra context after the name, e.g. "disability rights movement". */
  note?: string;
}

export interface SocialSection {
  heading: string;
  body: string[];
  /** Shown under the text; click to enlarge. */
  photos?: SocialPhoto[];
}

export interface SocialEntry {
  /** URL slug: /social/<id>/ */
  id: string;
  /** Short name on the grid tile. */
  name: string;
  tile: SocialTileSize;
  title: string;
  subtitle?: string;
  /** One line revealed on hover. */
  hook: string;
  org: string;
  role: string;
  date: string;
  /** Article lede. */
  summary: string;
  cover: SocialPhoto;
  facts: { label: string; value: string }[];
  sections: SocialSection[];
  contributions: string[];
  impact: string;
  tags: string[];
  /** A borrowed line shown after the first section. */
  quote?: SocialQuote;
  /** Extra photos at the end of the article. */
  gallery?: SocialPhoto[];
  video?: { id: string; title: string; cover: ImageMetadata };
  /** Attribution for visuals not made by me. */
  credits?: string;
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
