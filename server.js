import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const PORT = Number(process.env.PORT ?? 3100);

// Kun disse filer kan hentes.
const FILES = {
  "/": ["index.html", "text/html"],
  "/style.css": ["style.css", "text/css"],
  "/app.js": ["dist/src/app.js", "text/javascript"],
  "/split.js": ["dist/src/split.js", "text/javascript"],
};

createServer(async (req, res) => {
  const file = FILES[req.url ?? ""];
  if (!file) {
    res.writeHead(404).end("Ikke fundet");
    return;
  }
  const [path, type] = file;
  res.writeHead(200, { "Content-Type": `${type}; charset=utf-8` });
  res.end(await readFile(new URL(path, import.meta.url)));
}).listen(PORT, "127.0.0.1", () => console.log(`Åbn http://localhost:${PORT}`));
