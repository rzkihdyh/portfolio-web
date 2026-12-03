import type { APIRoute } from 'astro';
import { fetchLivePosts } from '../../lib/blog/posts';

// Runs on demand as a Vercel function; everything else on the site is static.
export const prerender = false;

const json = (body: unknown, init: ResponseInit & { cache: string }) =>
  new Response(JSON.stringify(body), {
    status: init.status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': init.cache },
  });

export const GET: APIRoute = async () => {
  try {
    const posts = await fetchLivePosts();
    // Cached at the edge for an hour, served stale for a day while refreshing.
    return json({ posts }, { cache: 'public, s-maxage=3600, stale-while-revalidate=86400' });
  } catch {
    return json({ posts: [], error: 'Medium feed unavailable' }, { status: 502, cache: 'no-store' });
  }
};
