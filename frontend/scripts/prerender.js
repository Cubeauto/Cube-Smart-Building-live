// Runs after `craco build`. Writes build/<page>/index.html for every public page, build/sitemap.xml and
// build/app.html (the empty shell server.js uses for pages that only exist in the browser, such as blog posts).
process.env.NODE_ENV = "production";
process.env.BABEL_ENV = "production";
const fs = require("fs");
const os = require("os");
const path = require("path");
const webpack = require("webpack");

const root = path.join(__dirname, "..");
const build = path.join(root, "build");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const safeJson = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

// Replaces exactly one thing in the template, and stops the build if index.html changed so it no longer matches.
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in build/index.html`);
  return html.replace(pattern, () => value);
}
const setMeta = (html, attr, key, value) => swap(html, new RegExp(`<meta ${attr}="${key}"[^>]*>`), `<meta ${attr}="${key}" content="${esc(value)}"/>`);

function compile(outDir) {
  return new Promise((resolve, reject) => {
    webpack({
      mode: "production", target: "node", context: root, entry: "./src/prerender.jsx", devtool: false,
      optimization: { minimize: false }, performance: false,
      output: { path: outDir, filename: "render.js", library: { type: "commonjs2" } },
      plugins: [new webpack.optimize.LimitChunkCountPlugin({ maxChunks: 1 })],
      resolve: { extensions: [".js", ".jsx", ".json"], alias: { "@": path.join(root, "src") } },
      module: { rules: [
        { test: /\.m?js$/, resolve: { fullySpecified: false } },
        { test: /\.jsx?$/, include: path.join(root, "src"), loader: require.resolve("babel-loader"),
          options: { babelrc: false, configFile: false, presets: [[require.resolve("babel-preset-react-app"), { runtime: "automatic" }]] } },
        { test: /\.css$/, type: "asset/source" },
      ] },
    }, (err, stats) => {
      if (err) return reject(err);
      if (stats.hasErrors()) return reject(new Error(stats.toString({ all: false, errors: true })));
      return resolve(path.join(outDir, "render.js"));
    });
  });
}

async function main() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cube-prerender-"));
  try {
    const { render, PATHS, SITE_URL } = require(await compile(tmp));
    const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
    fs.writeFileSync(path.join(build, "app.html"), template);

    for (const url of PATHS) {
      const { html, seo } = render(url);
      if (!seo || !/<h1[\s>]/.test(html)) throw new Error(`prerender: ${url} has no title or main heading`);
      const address = SITE_URL + url;
      let page = swap(template, /<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title><link rel="canonical" href="${address}"/><meta property="og:url" content="${address}"/>`);
      for (const [attr, key, value] of [
        ["name", "description", seo.description], ["name", "keywords", seo.keywords],
        ["property", "og:title", seo.title], ["property", "og:description", seo.description],
        ["name", "twitter:title", seo.title], ["name", "twitter:description", seo.description],
      ]) page = setMeta(page, attr, key, value);
      if (seo.jsonLd) page = swap(page, /<\/head>/, `<script type="application/ld+json" data-page-ld>${safeJson(seo.jsonLd)}</script></head>`);
      // Entrance animations start hidden; show that text when scripts are off.
      page = swap(page, /<noscript>[\s\S]*?<\/noscript>/, '<noscript><style>[style*="opacity:0"]{opacity:1!important}[style*="translateY(105%)"]{transform:none!important}[style*="clip-path"]{clip-path:none!important}</style></noscript>');
      page = swap(page, /<div id="root"><\/div>/, `<div id="root">${html}</div>`);
      const dir = path.join(build, url);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "index.html"), page);
    }

    const urls = PATHS.map((p) => `<url><loc>${SITE_URL}${p}</loc></url>`).join("");
    fs.writeFileSync(path.join(build, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
    console.log(`Prerendered ${PATHS.length} pages and sitemap.xml`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
