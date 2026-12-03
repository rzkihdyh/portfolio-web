/** Marks the table-of-contents link for the section currently being read. */
export function initToc(selector = '[data-toc-link]') {
  const links = document.querySelectorAll<HTMLAnchorElement>(selector);
  if (!links.length || !('IntersectionObserver' in window)) return;
  const targets = [...links]
    .map((a) => document.getElementById(a.dataset.tocLink!))
    .filter((t): t is HTMLElement => !!t);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.classList.toggle('is-active', a.dataset.tocLink === e.target.id));
      }
    },
    { rootMargin: '0px 0px -70% 0px' },
  );
  targets.forEach((t) => io.observe(t));
}
