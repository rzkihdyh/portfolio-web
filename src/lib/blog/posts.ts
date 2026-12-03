import type { Post } from '../../types';
import { medium } from '../../data/profile';
import { fetchMediumPosts } from './medium';
import fallback from '../../data/medium-fallback.json';

/** Latest posts for the Blog section; falls back to the saved snapshot if Medium is unreachable. */
export async function getLatestPosts(limit: number): Promise<Post[]> {
  try {
    return (await fetchMediumPosts(medium.feedUrl)).slice(0, limit);
  } catch {
    return (fallback as Post[]).slice(0, limit);
  }
}

/** Fresh posts straight from Medium (no fallback), for the live endpoint. */
export const fetchLivePosts = () => fetchMediumPosts(medium.feedUrl);
