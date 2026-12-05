const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
const error = dialog.querySelector('.error');

for (const link of document.querySelectorAll('[data-film]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    document.querySelector('#player-title').textContent = link.dataset.title;
    error.hidden = true;
    error.querySelector('a').href = link.dataset.video;
    dialog.querySelector('[data-share-film]').href = 'https://wa.me/?text=' + encodeURIComponent(link.dataset.share);
    video.poster = link.dataset.poster;
    video.src = link.dataset.video;
    dialog.showModal();
    video.play().catch(() => { if (video.error) error.hidden = false; });
  });
}

video.addEventListener('error', () => { if (dialog.open) error.hidden = false; });
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog && !dialog.matches(':hover')) dialog.close();
});
dialog.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
});
