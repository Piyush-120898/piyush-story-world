export const siteUrl = 'https://piyush-120898.github.io/piyush-story-world/';

const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function sharePreview({ path = '', title, description, image, alt }) {
  const url = new URL(path, siteUrl).href;
  return `<link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Plot &amp; Pitch">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:image" content="${new URL('assets/' + image, siteUrl).href}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:alt" content="${escape(alt)}">
  <meta name="twitter:card" content="summary_large_image">`;
}
