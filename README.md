# rizkilaeli.id

Personal portfolio built with [Astro](https://astro.build), deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Where things live

| What | File |
| --- | --- |
| Intro + contact links | `src/data/profile.ts`, `src/pages/index.astro` |
| Experience timeline | `src/data/experience.ts` |
| Awards & scholarships | `src/data/awards.ts` |
| Projects (one file each) | `src/content/projects/*.md` |
| Project filter categories | `src/data/categories.ts` |
| Design tokens (colors, type, spacing) | `src/styles/global.css` |

## Projects

Each project is a Markdown file. Frontmatter is the overview (title, tagline, period, roles, categories, stack, links);
the body is the write-up shown on `/projects/<slug>/`.

**Add a cover image:** put it in `src/assets/projects/<slug>/` and set `cover: ../../assets/projects/<slug>/cover.jpg`
(and `coverAlt`) in the frontmatter. Astro resizes and compresses it at build time. Without a cover, the card shows a
tinted placeholder (`hue`) or the YouTube thumbnail (`youtube`).

**Add a hover preview video:** put a short, muted, compressed MP4 in `public/projects/<slug>/preview.mp4` and set
`previewVideo: /projects/<slug>/preview.mp4`. It plays when the card is hovered.

**Grow a page into a case study:** add sections to the Markdown body (`## Problem`, `## Research`, `## Design process`,
`## Development`, `## Challenges`, `## Outcome`). Pages with three or more `##` sections get a table of contents.

## Blog

Posts come from the Medium RSS feed (latest 10). They are rendered at build time, then refreshed in the browser from
`/api/medium.json` (a Vercel function cached for an hour), so new articles appear without a redeploy. If Medium can't be
reached during a build, `src/data/medium-fallback.json` is used; refresh it with `npm run snapshot:medium`.

## Deploying on Vercel

The project was previously a Django app. In the Vercel project settings, set **Framework Preset** to **Astro** (build
command `npm run build`, output handled by `@astrojs/vercel`), and use Node.js 22.
