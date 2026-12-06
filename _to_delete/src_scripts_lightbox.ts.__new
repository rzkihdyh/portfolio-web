/**
 * Photo viewer: buttons with [data-lightbox-src] open the page's single
 * <dialog data-lightbox>. Esc, the close button or a click outside closes it,
 * and focus returns to the photo that opened it.
 */
export function initLightbox() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const img = dialog.querySelector<HTMLImageElement>('[data-lightbox-img]')!;
  const caption = dialog.querySelector<HTMLElement>('[data-lightbox-caption]')!;

  document.querySelectorAll<HTMLButtonElement>('[data-lightbox-src]').forEach((btn) =>
    btn.addEventListener('click', () => {
      img.src = btn.dataset.lightboxSrc!;
      img.alt = btn.dataset.lightboxAlt ?? '';
      caption.textContent = btn.dataset.lightboxCaption ?? '';
      caption.hidden = !caption.textContent;
      dialog.showModal();
    }),
  );

  // A click on the backdrop lands on the dialog element itself.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}
