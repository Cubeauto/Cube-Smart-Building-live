const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "build");
const port = Number(process.env.PORT || 3000);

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

// Pages that are only built in the browser. Any other address without its own file is a real "not found".
const browserOnly = /^\/(blog|portfolio)\/[^/]+\/?$|^\/(admin|sign-in|sign-up)(\/|$)/;

function cacheFor(filePath) {
  if (path.extname(filePath) === ".html") return "no-cache";
  // Only files under /static have a fingerprint in their name, so only those can be kept for good.
  return filePath.startsWith(path.join(root, "static") + path.sep) ? "public, max-age=31536000, immutable" : "public, max-age=3600";
}

function sendFile(res, filePath, status = 200) {
  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    res.writeHead(status, {
      "Content-Type": types[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": cacheFor(filePath)
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  let requestPath;
  try {
    requestPath = decodeURIComponent((req.url || "/").split("?")[0]);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad request");
    return;
  }
  const relativePath = path.normalize(requestPath).replace(/^([.][.][\\/])+/, "");
  const requestedFile = path.join(root, relativePath);
  const candidates = [requestedFile, path.join(requestedFile, "index.html")];
  const found = candidates.find((file) => fs.existsSync(file) && fs.statSync(file).isFile());
  if (found) sendFile(res, found);
  else sendFile(res, path.join(root, "app.html"), browserOnly.test(requestPath) ? 200 : 404);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Cube Smart Building server listening on ${port}`);
});
