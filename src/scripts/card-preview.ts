/** Plays a card's preview loop on hover (pointer devices only). */
export function initCardPreviews(selector = '[data-preview]') {
  if (!window.matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll<HTMLElement>(selector).forEach((card) => {
    const video = card.querySelector<HTMLVideoElement>('video');
    if (!video) return;
    card.addEventListener('mouseenter', () => {
      video.play().then(() => card.classList.add('is-playing')).catch(() => {});
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-playing');
      video.pause();
    });
  });
}
