// A small static server for app/ (Node 22, standard library only),
// for running the site locally without a build step: `node serve.ts`
// serves app/ on http://localhost:8080 (`--port <n>` for another
// port). It sends the MIME types a browser needs, refuses any path
// outside app/, and otherwise does nothing clever: a development
// convenience, not a web server for the internet.

import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const siteDir = resolve(fileURLToPath(new URL("./app", import.meta.url)));

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

function pickPort() {
  const args = process.argv.slice(2);
  const flagAt = args.indexOf("--port");
  const requested = flagAt === -1 ? 8080 : Number(args[flagAt + 1]);
  return Number.isInteger(requested) && requested > 0 && requested < 65536 ? requested : 8080;
}

function resolveInside(requestPath) {
  // Directory requests serve index.html; anything that would escape
  // app/ is refused before the filesystem is touched.
  let path = requestPath;
  if (path.endsWith("/")) path += "index.html";
  const resolved = resolve(join(siteDir, normalize(path)));
  const within = resolved === siteDir || resolved.startsWith(siteDir + sep);
  return within ? resolved : null;
}

function handleRequest(req, res) {
  const parsed = new URL(req.url ?? "/", "http://localhost");
  let path;
  try {
    path = decodeURIComponent(parsed.pathname);
  } catch {
    res.writeHead(400).end("bad request");
    return;
  }
  const resolved = resolveInside(path);
  if (!resolved) {
    res.writeHead(403).end("forbidden");
    return;
  }
  let bytes;
  try {
    const stat = statSync(resolved);
    if (!stat.isFile()) throw new Error("not a file");
    bytes = stat.size;
  } catch {
    res.writeHead(404).end("not found");
    return;
  }
  res.writeHead(200, {
    "content-type": TYPES[extname(resolved).toLowerCase()] ?? "application/octet-stream",
    "content-length": bytes,
    "cache-control": "no-store",
  });
  createReadStream(resolved).pipe(res);
}

const port = pickPort();
const server = createServer(handleRequest);

server.listen(port, "127.0.0.1", () => {
  console.log(`app/ is on http://localhost:${port}`);
});
