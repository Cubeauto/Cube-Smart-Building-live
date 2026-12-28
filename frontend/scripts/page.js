// Puts one rendered page into the HTML template. Used by scripts/prerender.js at build time and render.js on the server.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const safeJson = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

// Replaces exactly one thing, and fails if index.html changed so it no longer matches.
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`${pattern} not found in the page template`);
  return html.replace(pattern, () => value);
}
const setMeta = (html, attr, key, value) => swap(html, new RegExp(`<meta ${attr}="${key}"[^>]*>`), `<meta ${attr}="${key}" content="${esc(value)}"/>`);

module.exports = function buildPage({ template, html, seo, address, image = "", data = null }) {
  if (!seo || !/<h1[\s>]/.test(html)) throw new Error(`${address} has no title or main heading`);
  let page = swap(template, /<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title><link rel="canonical" href="${esc(address)}"/><meta property="og:url" content="${esc(address)}"/>`);
  for (const [attr, key, value] of [
    ["name", "description", seo.description], ["name", "keywords", seo.keywords],
    ["property", "og:title", seo.title], ["property", "og:description", seo.description],
    ["name", "twitter:title", seo.title], ["name", "twitter:description", seo.description],
    ...(image ? [["property", "og:image", image], ["property", "og:image:alt", seo.title], ["name", "twitter:image", image]] : []),
  ]) page = setMeta(page, attr, key, value);
  if (seo.jsonLd) page = swap(page, /<\/head>/, `<script type="application/ld+json" data-page-ld>${safeJson(seo.jsonLd)}</script></head>`);
  // Entrance animations start hidden; show that text when scripts are off.
  page = swap(page, /<noscript>[\s\S]*?<\/noscript>/, '<noscript><style>[style*="opacity:0"]{opacity:1!important}[style*="translateY(105%)"]{transform:none!important}[style*="clip-path"]{clip-path:none!important}</style></noscript>');
  const pageData = data ? `<script type="application/json" id="page-data">${safeJson(data)}</script>` : "";
  return swap(page, /<div id="root"><\/div>/, `<div id="root">${html}</div>${pageData}`);
};
