// Runs after `craco build`. Writes build/<page>/index.html for every public page, build/sitemap.xml and
// build/app.html (the empty shell server.js falls back to). It also leaves build/server-render/render.js, which
// render.js uses to build blog and portfolio pages as they are requested.
process.env.NODE_ENV = "production";
process.env.BABEL_ENV = "production";
const fs = require("fs");
const path = require("path");
const webpack = require("webpack");
const buildPage = require("./page");

const root = path.join(__dirname, "..");
const build = path.join(root, "build");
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
  const { render, PATHS, SITE_URL } = require(await compile(path.join(build, "server-render")));
  const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
  fs.writeFileSync(path.join(build, "app.html"), template);

  for (const url of PATHS) {
    const { html, seo } = render(url);
    const page = buildPage({ template, html, seo, address: SITE_URL + url });
    const dir = path.join(build, url);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), page);
  }

  const urls = PATHS.map((p) => `<url><loc>${SITE_URL}${p}</loc></url>`).join("");
  fs.writeFileSync(path.join(build, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
  console.log(`Prerendered ${PATHS.length} pages and sitemap.xml`);
}

main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
