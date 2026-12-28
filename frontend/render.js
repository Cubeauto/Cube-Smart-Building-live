// Builds blog and portfolio pages as full HTML when they are requested, because their content lives in the backend and
// changes without a new deploy. If anything goes wrong, server.js sends the normal page and the browser builds it.
const fs = require("fs");
const path = require("path");

const FRESH_MS = 5 * 60 * 1000;
const TIMEOUT_MS = 4000;
const MAX_ENTRIES = 300;
const build = path.join(__dirname, "build");
const PAGES = [
  [/^\/blog$/, () => "/api/blog"],
  [/^\/portfolio$/, () => "/api/projects"],
  [/^\/blog\/([a-z0-9-]{1,120})$/i, (id) => `/api/blog/${id}`],
  [/^\/portfolio\/([a-z0-9-]{1,120})$/i, (id) => `/api/projects/${id}`],
];

let kit; // Loaded on first use; null when the build has no server-render step.
function loadKit() {
  if (kit !== undefined) return kit;
  try {
    kit = {
      ...require(path.join(build, "server-render", "render.js")),
      buildPage: require("./scripts/page"),
      template: fs.readFileSync(path.join(build, "app.html"), "utf8"),
    };
  } catch (error) {
    console.error(`Server rendering is off: ${error.message}`);
    kit = null;
  }
  return kit;
}

const cache = new Map(); // address -> { at, value, pending }

// Returns the backend's reply, or null when it says "not found". An old copy is used at once and refreshed behind the
// scenes, so readers only ever wait for the first request.
function load(address, origin) {
  const hit = cache.get(address);
  const refresh = () => {
    const entry = cache.get(address) || {};
    if (entry.pending) return entry.pending;
    entry.pending = fetch(origin + address, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: { accept: "application/json" } })
      .then(async (reply) => {
        if (reply.status === 404) { cache.delete(address); return null; }
        if (!reply.ok) throw new Error(`status ${reply.status}`);
        const value = await reply.json();
        cache.delete(address);
        cache.set(address, { at: Date.now(), value });
        if (cache.size > MAX_ENTRIES) cache.delete(cache.keys().next().value);
        return value;
      })
      .catch((error) => { if (entry.value === undefined) cache.delete(address); else entry.pending = null; throw error; });
    cache.set(address, entry);
    return entry.pending;
  };
  if (hit?.value === undefined) return refresh();
  if (Date.now() - hit.at > FRESH_MS) refresh().catch((error) => console.error(`Could not refresh ${address}: ${error.message}`));
  return Promise.resolve(hit.value);
}

// { html } when the page was built, false when the article or project does not exist, null to leave it to server.js.
async function renderPage(url, origin) {
  const match = PAGES.map(([pattern, address]) => [pattern.exec(url), address]).find(([m]) => m);
  if (!match || !loadKit()) return null;
  const address = match[1](match[0][1]);
  try {
    const reply = await load(address, origin);
    if (reply === null) return false;
    const { render, buildPage, template, SITE_URL, photoUrl, ownPhotos } = kit;
    const value = JSON.parse(ownPhotos(JSON.stringify(reply)));
    const data = { [address]: value };
    const { html, seo } = render(url, data);
    const photo = photoUrl(value.cover || value.photos?.[0] || "");
    return { html: buildPage({ template, html, seo, data, address: SITE_URL + url, image: photo && new URL(photo, SITE_URL).href }) };
  } catch (error) {
    console.error(`Could not build ${url} on the server: ${error.message}`);
    return null;
  }
}

module.exports = { renderPage };
