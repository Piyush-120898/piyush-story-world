import { libraryFilms } from './films.mjs';

const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function renderFilm(film, featured = false) {
  const title = escape(film.title.join(' '));
  const category = escape(film.category.join(' '));
  const poster = './assets/' + film.slug + '-poster.jpg';
  const still = `<img class="poster" src="${poster}" alt="" width="480" height="848" ${featured ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  const details = `<span class="category">${category}</span><h2>${title}</h2>`;
  const play = `<span class="play" aria-hidden="true">▶</span>`;
  const attributes = `href="./assets/${film.slug}.mp4" data-film data-title="${title}" data-poster="${poster}" aria-label="Play ${title}, ${category}, ${film.duration}"`;
  if (featured) {
    return `<article class="feature" id="${film.slug}">
      <a ${attributes}>
        <div class="feature-copy"><span class="feature-label">Featured film</span>
          ${details}<p>${escape(film.description)}</p>
          <span class="watch">${play} Watch film <span class="runtime">${film.duration}</span></span>
        </div>
        <div class="feature-scenes" aria-hidden="true">
          ${film.scene ? `<img class="office" src="./assets/${film.scene}" alt="">` : ''}${still}
        </div>
      </a>
    </article>`;
  }
  return `<article class="film-card" id="${film.slug}">
    <a ${attributes}>
      <div class="frame">${still}${play}<span class="time">${film.duration}</span></div>
      ${details}
    </a>
  </article>`;
}

export function renderLibrary() {
  const [featured, ...collection] = libraryFilms;
  return `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Film library | Plot &amp; Pitch</title>
  <meta name="description" content="Watch Plot &amp; Pitch’s short animated films for local businesses. Featured: ${escape(featured.title.join(' '))} (${escape(featured.category.join(' '))}).">
  <meta name="theme-color" content="#fcf1e2"><link rel="icon" href="./favicon.svg">
  <link rel="stylesheet" href="./library.css"><script src="./library.js" defer></script>
</head><body>
  <a class="skip" href="#library">Skip to films</a>
  <header class="masthead"><a href="./index.html" aria-label="Plot and Pitch homepage"><img src="./assets/plot-and-pitch.webp" alt="Plot &amp; Pitch" width="660" height="126"></a>
    <nav aria-label="Main navigation"><a href="./index.html">Home</a><a href="./films.html" aria-current="page">Films</a></nav>
  </header>
  <main id="library"><div class="edition"><h1>The film <em>library.</em></h1><span>${libraryFilms.length} films</span></div>
    ${renderFilm(featured, true)}
    <section aria-labelledby="collection"><h2 id="collection">More from the studio</h2>
      <div class="shelf">${collection.map(film => renderFilm(film)).join('\n')}</div>
    </section>
  </main>
  <footer><a href="./index.html">Plot &amp; Pitch</a><a href="#library">Back to top</a></footer>
  <dialog aria-labelledby="player-title"><div class="player-head"><h2 id="player-title"></h2><button type="button" aria-label="Close player" autofocus>×</button></div>
    <video controls playsinline preload="none"></video><p class="error" hidden>Playback unavailable. <a>Open the video directly</a>.</p>
  </dialog>
</body></html>`;
}
