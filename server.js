import { createServer } from "http";
import { readFileSync } from "fs";
import { checkRisk } from "./risk.js";

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (url.pathname === "/check") {
    const wallet = url.searchParams.get("wallet") || "";
    res.writeHead(200, { "Content-Type": "application/json" });
    try {
      const data = await checkRisk(wallet);
      res.end(JSON.stringify(data));
    } catch (e) {
      res.end(JSON.stringify({ error: e.message }));
    }
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(readFileSync("./index.html", "utf-8"));
});

const PORT = 3000;
server.listen(PORT, () => console.log("Servidor en http://localhost:" + PORT));
