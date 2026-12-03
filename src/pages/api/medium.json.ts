import type { APIRoute } from 'astro';
import { fetchMediumPosts } from '../../lib/medium';

// Runs on demand as a Vercel function; everything else on the site is static.
export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const posts = await fetchMediumPosts();
    return new Response(JSON.stringify({ posts }), {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        // Cache at the edge for an hour, serve stale for a day while refreshing.
        'cache-control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ posts: [], error: 'Medium feed unavailable' }), {
      status: 502,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
};
