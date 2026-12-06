/* ---------------------------------------------------------------- */
/* Social site (/social and /social/<id>/)                           */
/* ---------------------------------------------------------------- */

/** Where an initiative sits in the "show up → listen → build" thread. */
export type SocialStage = 'show-up' | 'listen' | 'build';

/** Width of a tile in the /social photo grid (six columns). */
export type SocialTileSize = 'half' | 'third' | 'twothird' | 'full';

export interface SocialPhoto {
  src: ImageMetadata;
  alt: string;
  caption?: string;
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
  stage: SocialStage;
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
  /** Extra photos at the end of the article. */
  gallery?: SocialPhoto[];
  video?: { id: string; title: string; cover: ImageMetadata };
  /** Attribution for visuals not made by me. */
  credits?: string;
  links?: { label: string; url: string }[];
}

