# rizkilaeli.id

Personal portfolio built with [Astro](https://astro.build), deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
npm run check    # type-check
```

## Structure

```
src/
├── pages/            Routes only: compose sections, no logic of their own
│   ├── index.astro             Home = About, Experience, Projects, Awards, Blog
│   ├── projects/[slug].astro   One page per project file
│   └── api/medium.json.ts      Live Medium feed (Vercel function)
├── sections/         One component per home-page section
├── components/       Reusable pieces, grouped by feature
│   ├── layout/       Nav, Footer, ThemeToggle, BrandMark
│   ├── ui/           Generic building blocks: SectionHeader, FilterBar, ContactLinks, Icon, Prose, Callout, TableOfContents
│   ├── experience/   TimelineItem
│   ├── projects/     ProjectCard, ProjectMedia, ProjectHeader, ProjectFacts, YouTubeEmbed
│   ├── awards/       AwardItem
│   └── blog/         BlogCard
├── content/projects/ Project write-ups (Markdown)
├── data/             Plain content: profile, experience, awards, categories
├── lib/              Data access + helpers (getProjects, getAwards, getLatestPosts, formatDate)
├── scripts/          Browser behaviour, one module each (filters, theme, nav, reveal, blog refresh…)
├── types/            Shared TypeScript types
├── styles/           tokens · base · layout · motion (global.css imports them)
└── assets/logos/     Organisation logos for the timeline
```

How it is split:

- **One job per file.** Pages compose, sections lay out, components render, `lib/` fetches and shapes data, `scripts/` handle interaction.
- **Add content without touching code.** A new project is a new Markdown file; a new role, award or category is one entry in `data/`. Filters are driven by `data-filter-*` attributes, so any section can reuse them.
- **Components depend on types, not sources.** Sections ask `lib/` for data (`getProjects()`, `getLatestPosts()`), so the blog source or project storage can change without editing the UI.

## Editing content

| What | File |
| --- | --- |
| Intro + contact links | `src/data/profile.ts`, `src/sections/About.astro` |
| Experience timeline (+ logos) | `src/data/experience.ts`, `src/assets/logos/` |
| Awards & scholarships | `src/data/awards.ts` |
| Projects (one file each) | `src/content/projects/*.md` |
| Project filter categories | `src/data/categories.ts` |
| Design tokens (colors, type, spacing) | `src/styles/tokens.css` |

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
