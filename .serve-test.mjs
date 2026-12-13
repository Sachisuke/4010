import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { join } from "node:path";
const root = new URL("./dist/", import.meta.url).pathname.replace(/^\/(\w):/, "$1:");
createServer((req, res) => {
  const p = req.url === "/" ? "index.html" : req.url.slice(1);
  try {
    const buf = readFileSync(join(root, p));
    const type = p.endsWith(".png") ? "image/png" : p.endsWith(".css") ? "text/css" : "text/html; charset=utf-8";
    res.writeHead(200, { "content-type": type }); res.end(buf);
  } catch { res.writeHead(404); res.end("nf"); }
}).listen(8765, "127.0.0.1", () => console.log("READY"));