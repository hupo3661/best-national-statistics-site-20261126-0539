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

const appDir = resolve(fileURLToPath(new URL("./app", import.meta.url)));
const args = process.argv.slice(2);
const flagAt = args.indexOf("--port");
const requested = flagAt === -1 ? 8080 : Number(args[flagAt + 1]);
const listenPort = Number.isInteger(requested) && requested > 0 && requested < 65536 ? requested : 8080;

const MIME = {
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".html": "text/html; charset=utf-8",
};

const httpServer = createServer((req, res) => {
  const parsed = new URL(req.url ?? "/", "http://localhost");
  let path;
  try {
    path = decodeURIComponent(parsed.pathname);
  } catch {
    res.writeHead(400).end("bad request");
    return;
  }
  if (path.endsWith("/")) path += "index.html";
  const resolved = resolve(join(appDir, normalize(path)));
  const within = resolved === appDir || resolved.startsWith(appDir + sep);
  if (!within) {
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
    "content-type": MIME[extname(resolved).toLowerCase()] ?? "application/octet-stream",
    "content-length": bytes,
    "cache-control": "no-store",
  });
  createReadStream(resolved).pipe(res);
});

httpServer.listen(listenPort, "127.0.0.1", () => {
  console.log(`app/ is on http://localhost:${listenPort}`);
});
