import { createServer } from "node:http";
import { plan, demoInput } from "./core.ts";
import { paginaHTML } from "./pagina.ts";

export const DEFAULT_PORT = 19610;

function sendJSON(res: any, code: number, value: unknown): void {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(value));
}

export function createApp(port: number): any {
  return createServer((req: any, res: any) => {
    const url = new URL(req.url, "http://127.0.0.1");
    if (url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(paginaHTML);
    } else if (url.pathname === "/api/health") {
      sendJSON(res, 200, { ok: true, agente: "ara1961", porta: port });
    } else if (url.pathname === "/api/demo") {
      sendJSON(res, 200, plan(demoInput()));
    } else if (url.pathname === "/api/bento") {
      if (req.method !== "POST") return sendJSON(res, 405, { error: "POST only" });
      let body = "";
      req.on("data", (chunk: any) => (body += chunk));
      req.on("end", () => {
        try {
          sendJSON(res, 200, plan(JSON.parse(body)));
        } catch (err: any) {
          sendJSON(res, 400, { error: String(err.message || err) });
        }
      });
    } else {
      sendJSON(res, 404, { error: "not found" });
    }
  });
}

export function serve(): void {
  const port = Number(process.env.ARA_PORT || DEFAULT_PORT);
  const server = createApp(port);
  server.listen(port, "127.0.0.1", () => {
    console.log(`ara1961 http://127.0.0.1:${server.address().port}`);
  });
}
