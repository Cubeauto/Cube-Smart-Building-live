const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const { renderPage } = require("./render");

const root = path.join(__dirname, "build");
const port = Number(process.env.PORT || 3000);
// The app that handles enquiries, chat, blog, projects and staff sign-in.
const backend = new URL(process.env.BACKEND_ORIGIN || "https://cubesmart-modular.emergent.host");
const BACKEND_TIMEOUT_MS = 90000;

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2"
};

// If the backend is slow, these pages are built in the browser instead. Any other address without its own file is a real "not found".
const browserOnly = /^\/(blog|portfolio)\/[^/]+\/?$/;

// Addresses used by the previous website.
const moved = {
  "/about": "/#about",
  "/container-homes": "/modular-homes",
  "/metal-frame-homes": "/modular-homes",
  "/privacy-policy": "/privacy",
  "/admin/login": "/admin"
};

function sendText(res, status, text) {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(text);
}

function sendFile(res, filePath, status = 200) {
  fs.readFile(filePath, (error, data) => {
    if (error) return sendText(res, 404, "Not found");
    const hashed = filePath.startsWith(path.join(root, "static") + path.sep);
    const html = path.extname(filePath) === ".html";
    res.writeHead(status, {
      "Content-Type": types[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": html ? "no-cache" : hashed ? "public, max-age=31536000, immutable" : "public, max-age=3600"
    });
    res.end(data);
  });
}

// Passes /api requests to the backend, so visitors only ever deal with this site's own address.
function proxyApi(req, res) {
  const headers = { ...req.headers, host: backend.host, "accept-encoding": "identity" };
  for (const name of ["connection", "keep-alive", "upgrade", "te", "trailer", "proxy-authorization", "x-forwarded-host"]) delete headers[name];
  headers["x-forwarded-for"] = [req.headers["x-forwarded-for"], req.socket.remoteAddress].filter(Boolean).join(", ");
  const site = `https://${req.headers["x-forwarded-host"] || req.headers.host || ""}`;
  const client = backend.protocol === "http:" ? http : https;

  const upstream = client.request({
    protocol: backend.protocol, hostname: backend.hostname, port: backend.port || undefined,
    method: req.method, path: req.url, headers, timeout: BACKEND_TIMEOUT_MS
  }, (reply) => {
    const out = { ...reply.headers };
    for (const name of ["connection", "keep-alive", "transfer-encoding", "server", "cf-ray", "cf-cache-status", "nel", "report-to", "alt-svc", "set-cookie"]) delete out[name];
    if (out.location) out.location = out.location.split(backend.origin).join(site);
    // Share previews and the sitemap contain full links, which must use this site's address.
    if (/^(text\/html|application\/xml|text\/xml)/.test(out["content-type"] || "")) {
      const chunks = [];
      reply.on("data", (c) => chunks.push(c));
      reply.on("end", () => {
        const body = Buffer.from(Buffer.concat(chunks).toString("utf8").replace(new RegExp(`https?://${backend.host.replace(/\./g, "\\.")}`, "g"), site));
        out["content-length"] = body.length;
        res.writeHead(reply.statusCode, out);
        res.end(body);
      });
    } else {
      res.writeHead(reply.statusCode, out);
      reply.pipe(res);
    }
    reply.on("error", () => res.destroy());
  });
  upstream.on("timeout", () => upstream.destroy(new Error("timeout")));
  upstream.on("error", (error) => {
    console.error(`Backend request failed: ${req.method} ${req.url.split("?")[0]}: ${error.message}`);
    if (res.headersSent) return res.destroy();
    res.writeHead(502, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ detail: "This isn't available right now. Please call us on 1300 991 272." }));
  });
  res.on("close", () => upstream.destroy());
  req.pipe(upstream);
}

const host = (req) => String(req.headers["x-forwarded-host"] || req.headers.host || "").split(":")[0].toLowerCase();

const server = http.createServer(async (req, res) => {
  const [rawPath, query] = (req.url || "/").split("?");
  // One public address: the bare domain forwards to www. API calls from pages that are already open still go through.
  if (host(req) === "cubesmartbuilding.com.au" && !rawPath.startsWith("/api/")) {
    res.writeHead(301, { Location: `https://www.cubesmartbuilding.com.au/${rawPath.replace(/^[/\\]+/, "")}${query ? `?${query}` : ""}` });
    return res.end();
  }
  let requestPath;
  try {
    requestPath = decodeURIComponent(rawPath);
  } catch {
    return sendText(res, 400, "Bad request");
  }
  if (requestPath.includes("\0")) return sendText(res, 400, "Bad request");
  if (requestPath.startsWith("/api/")) return proxyApi(req, res);

  const target = moved[requestPath.replace(/\/+$/, "")];
  if (target) {
    res.writeHead(301, { Location: target });
    return res.end();
  }
  // Staff sign-in only works on the backend's own address.
  if (/^\/(admin|sign-in|sign-up)(\/|$)/.test(requestPath)) {
    res.writeHead(302, { Location: `${backend.origin}${rawPath}${query ? `?${query}` : ""}`, "X-Robots-Tag": "noindex" });
    return res.end();
  }

  // Blog and portfolio pages are filled with the latest content from the backend.
  const page = await renderPage(requestPath.replace(/\/+$/, ""), backend.origin);
  if (page) {
    res.writeHead(200, { "Content-Type": types[".html"], "Cache-Control": "no-cache" });
    return res.end(page.html);
  }

  const requestedFile = path.join(root, path.normalize(requestPath).replace(/^([.][.][\\/])+/, ""));
  if (requestedFile.startsWith(path.join(root, "server-render"))) return sendText(res, 404, "Not found");
  // Each public page has its own index.html, written by scripts/prerender.js.
  const found = [requestedFile, path.join(requestedFile, "index.html")]
    .find((file) => file.startsWith(root + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile());
  if (found) return sendFile(res, found);
  if (/\.[a-z0-9]{2,5}$/i.test(requestPath)) return sendText(res, 404, "Not found");
  return sendFile(res, path.join(root, "app.html"), browserOnly.test(requestPath) && page !== false ? 200 : 404);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Cube Smart Building server listening on ${port}`);
});
