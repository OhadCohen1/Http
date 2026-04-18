import { readFile } from "node:fs/promises";
import { IncomingMessage, ServerResponse } from "node:http";
import { join  } from "node:path";
import { data } from "./server.js";

const publicDir = join(import.meta.dirname, "public");

async function serveStaticFile(
  res: ServerResponse,
  fileName: string,
  contentType: string,
) {
  try {
    const filePath = join(publicDir, fileName);
    const fileContents = await readFile(filePath);
    res.writeHead(200, { "Content-Type": contentType });
    res.end(fileContents);
  } catch {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Failed to read static file");
  }
}

export async function handleRoutes(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<boolean> {
  if (req.url === "/api/data") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
    return true;
  }

  if (req.url === "/api/status") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "Server is running", version: "1.0.0" }));
    return true;
  }

  if (req.url === "/") {
    await serveStaticFile(res, "index.html", "text/html");
    return true;
  }

  if (req.url === "/style.css") {
    await serveStaticFile(res, "style.css", "text/css");
    return true;
  }

  if (req.url === "/app.js") {
    await serveStaticFile(res, "app.js", "application/javascript");
    return true;
  }

  return false;
}
