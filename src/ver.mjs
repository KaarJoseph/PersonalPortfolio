// Vista previa local: node src/ver.mjs  ->  http://localhost:4180
// Se comporta como Netlify: carpetas con index.html, 404.html y conexiones reutilizadas.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = normalize(fileURLToPath(new URL("..", import.meta.url))), PORT = +process.env.PORT || 4180;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".woff2": "font/woff2", ".otf": "font/otf", ".ttf": "font/ttf", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8" };

createServer(async (req, res) => {
  const send = (code, type, body) => { res.writeHead(code, { "Content-Type": type, "Content-Length": body.length, "Cache-Control": "no-cache" }); res.end(req.method === "HEAD" ? undefined : body); };
  try {
    const url = new URL(req.url, "http://x"), path = decodeURIComponent(url.pathname);
    let file = normalize(join(ROOT, path));
    if (!file.startsWith(ROOT) || path.split("/").some((p) => p.startsWith("."))) throw 0;
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith("/")) { res.writeHead(301, { Location: path + "/" + url.search }); return res.end(); }
      file += (file.endsWith(sep) ? "" : sep) + "index.html";
    }
    send(200, TYPES[extname(file).toLowerCase()] || "application/octet-stream", await readFile(file));
  } catch {
    send(404, TYPES[".html"], await readFile(join(ROOT, "404.html")).catch(() => Buffer.from("404")));
  }
}).listen(PORT, "127.0.0.1", () => console.log(`http://localhost:${PORT}`));
