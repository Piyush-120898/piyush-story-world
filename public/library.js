const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
const error = dialog.querySelector('.error');

// Older library links used the reel slug as a fragment.
const previousCard = document.getElementById(location.hash.slice(1))?.querySelector('a[data-card]');
if (previousCard) location.replace(previousCard.href);

const copyButton = document.querySelector('[data-copy-link]');
if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const status = copyButton.parentElement.querySelector('[role=status]');
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copyLink);
      status.textContent = 'Link copied';
    } catch {
      status.textContent = copyButton.dataset.copyLink;
    }
  });
}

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
