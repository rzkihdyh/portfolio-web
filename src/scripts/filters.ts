/**
 * Generic filtering. Works for any [data-filter-group] that contains
 * buttons with [data-filter] and items with [data-filter-values="a|b"],
 * so new sections can use it without changing this file.
 */
type DocWithVT = Document & { startViewTransition?: (cb: () => void) => { finished?: Promise<void> } };

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function apply(group: HTMLElement, value: string) {
  const buttons = group.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const items = group.querySelectorAll<HTMLElement>('[data-filter-values]');
  const status = group.querySelector<HTMLElement>('[data-filter-status]');
  let shown = 0;

  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
  items.forEach((item) => {
    const match = value === 'all' || item.dataset.filterValues!.split('|').includes(value);
    item.hidden = !match;
    if (match) {
      shown++;
      item.classList.add('is-in'); // don't leave a filtered-in item waiting on the reveal observer
    }
  });
  if (status) status.textContent = `Showing ${shown} item${shown === 1 ? '' : 's'}`;
}

function withTransition(update: () => void) {
  const doc = document as DocWithVT;
  if (doc.startViewTransition && !reduceMotion.matches) doc.startViewTransition(update);
  else update();
}

export function initFilters(selector = '[data-filter-group]') {
  document.querySelectorAll<HTMLElement>(selector).forEach((group) => {
    group.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((b) =>
      b.addEventListener('click', () => {
        if (b.getAttribute('aria-pressed') === 'true') return;
        withTransition(() => apply(group, b.dataset.filter!));
      }),
    );
  });
}
