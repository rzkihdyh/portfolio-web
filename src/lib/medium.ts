/**
 * Minimal Medium RSS reader. No dependencies, so it runs at build time,
 * inside the /api/medium.json function, and from `node` for the snapshot script.
 */
export interface Post {
  title: string;
  url: string;
  /** ISO date string. */
  date: string;
  excerpt: string;
}

const FEED_URL = 'https://medium.com/feed/@rzkihdyh_';

const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–',
  rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“',
};

const decode = (s: string) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);

const stripTags = (s: string) => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  if (!m) return '';
  return m[1].replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim();
};

const truncate = (s: string, max = 180) => {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:–—-]+$/, '') + '…';
};

function excerptFrom(html: string): string {
  const paragraphs = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => stripTags(m[1]));
  const text = paragraphs.filter((p) => p.length > 0).join(' ');
  return truncate(text || stripTags(html));
}

export function parseFeed(xml: string): Post[] {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
  return items
    .map((item) => {
      const link = tag(item, 'link').split('?')[0];
      const date = new Date(tag(item, 'pubDate'));
      return {
        title: decode(tag(item, 'title')).trim(),
        url: link,
        date: isNaN(date.getTime()) ? '' : date.toISOString(),
        excerpt: excerptFrom(tag(item, 'content:encoded')),
      };
    })
    .filter((p) => p.title && p.url);
}

export async function fetchMediumPosts(timeoutMs = 6000): Promise<Post[]> {
  const res = await fetch(FEED_URL, {
    headers: { 'user-agent': 'Mozilla/5.0 (portfolio feed reader)', accept: 'application/rss+xml, text/xml' },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`Medium feed responded ${res.status}`);
  const posts = parseFeed(await res.text());
  if (!posts.length) throw new Error('Medium feed had no posts');
  return posts;
}
