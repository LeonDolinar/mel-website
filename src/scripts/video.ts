export function initVideo() {
  const dialog = document.querySelector<HTMLDialogElement>('dialog.video')!;
  const frame = dialog.querySelector('.video-frame')!;

  // YouTube is only contacted once someone asks for the video.
  document.querySelector<HTMLAnchorElement>('[data-video]')!.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${(event.currentTarget as HTMLElement).dataset.video}?autoplay=1`;
    iframe.title = 'Video';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.replaceChildren(iframe);
    dialog.showModal();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector('.video-close')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => frame.replaceChildren());
}
