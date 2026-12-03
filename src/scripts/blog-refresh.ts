/**
 * Replaces build-time blog cards with fresh ones from the live endpoint.
 * New cards are cloned from the <template> that BlogCard renders, so the
 * markup lives in one place.
 */
import type { Post } from '../types';
import { formatDate } from '../lib/format';

function fill(template: HTMLTemplateElement, post: Post): Node {
  const node = template.content.cloneNode(true) as DocumentFragment;
  const set = (field: string, fn: (el: HTMLElement) => void) => {
    const el = node.querySelector<HTMLElement>(`[data-field="${field}"]`);
    if (el) fn(el);
  };
  set('link', (el) => ((el as HTMLAnchorElement).href = post.url));
  set('date', (el) => {
    (el as HTMLTimeElement).dateTime = post.date;
    el.textContent = formatDate(post.date);
  });
  set('title', (el) => (el.textContent = post.title));
  set('excerpt', (el) => (el.textContent = post.excerpt));
  node.querySelector('[data-reveal]')?.classList.add('is-in');
  return node;
}

export async function refreshPosts(endpoint = '/api/medium.json') {
  const list = document.querySelector<HTMLElement>('[data-posts]');
  const template = document.querySelector<HTMLTemplateElement>('[data-post-template]');
  if (!list || !template) return;

  const limit = Number(list.dataset.limit) || 6;
  const shown = [...list.querySelectorAll<HTMLAnchorElement>('[data-field="link"]')].map((a) => a.href).join();

  try {
    const res = await fetch(endpoint);
    if (!res.ok) return;
    const { posts } = (await res.json()) as { posts: Post[] };
    const next = posts.slice(0, limit);
    if (!next.length || next.map((p) => p.url).join() === shown) return;
    list.replaceChildren(...next.map((p) => fill(template, p)));
  } catch {
    /* keep the build-time posts */
  }
}
