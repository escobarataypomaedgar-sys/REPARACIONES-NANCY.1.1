import { createServer } from "http";
import { readFile } from "fs/promises";
import { extname, isAbsolute, join, normalize, relative } from "path";
import { despachar } from "./lib/despachar.mjs";
import { cargarEntorno, RAIZ } from "./lib/entorno.mjs";

cargarEntorno();

const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8"
};

const servidor = createServer(async function (req, res) {
  const url = new URL(req.url || "/", "http://127.0.0.1");

  if (url.pathname.startsWith("/api/")) {
    const trozos = [];
    for await (const trozo of req) {
      trozos.push(trozo);
    }
    const resultado = await despachar({
      method: req.method,
      path: url.pathname,
      headers: req.headers,
      body: Buffer.concat(trozos).toString("utf8"),
      ip: req.socket.remoteAddress || ""
    });
    res.writeHead(resultado.status, resultado.headers);
    res.end(resultado.body);
    return;
  }

  let ruta = decodeURIComponent(url.pathname);
  if (ruta.endsWith("/")) {
    ruta += "index.html";
  }
  const archivo = normalize(join(RAIZ, ruta));
  const relativo = relative(RAIZ, archivo);
  if (relativo.startsWith("..") || isAbsolute(relativo)) {
    res.writeHead(403);
    res.end("No permitido");
    return;
  }

  try {
    const contenido = await readFile(archivo);
    const tipo = TIPOS[extname(archivo).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": tipo });
    res.end(contenido);
  } catch (error) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("No encontrado");
  }
});

servidor.listen(4200, "127.0.0.1", function () {
  console.log("Reparaciones de Motos Nancy en http://127.0.0.1:4200/");
});
