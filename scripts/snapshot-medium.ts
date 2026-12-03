// Refreshes the offline fallback used when Medium can't be reached at build time.
// Run: npm run snapshot:medium
import { writeFileSync } from 'node:fs';
import { fetchMediumPosts } from '../src/lib/blog/medium.ts';
import { medium } from '../src/data/profile.ts';

const posts = await fetchMediumPosts(medium.feedUrl);
writeFileSync(new URL('../src/data/medium-fallback.json', import.meta.url), JSON.stringify(posts, null, 2) + '\n');
console.log(`Saved ${posts.length} posts.`);
