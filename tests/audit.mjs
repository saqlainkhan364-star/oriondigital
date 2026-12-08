import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const rootDir = path.resolve("c:/Users/Lenovo/Downloads/New Project/orion-digital");
const mimeTypes = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".svg": "image/svg+xml", ".jpg": "image/jpeg" };

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let rel = (req.url || "/").split("?")[0];
      if (rel === "/") rel = "/index.html";
      if (rel.startsWith("/orion-digital/")) rel = rel.slice("/orion-digital".length);
      const fp = path.join(rootDir, rel);
      if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
        res.writeHead(200, { "Content-Type": mimeTypes[path.extname(fp)] || "application/octet-stream" });
        fs.createReadStream(fp).pipe(res);
      } else {
        res.writeHead(404);
        res.end("Not found");
      }
    });
    server.listen(0, "127.0.0.1", () => resolve({ server, baseUrl: `http://127.0.0.1:${server.address().port}/orion-digital` }));
  });
}

const { server, baseUrl } = await startServer();
const browser = await chromium.launch({ headless: true, channel: "msedge" });

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${baseUrl}/index.html`, { waitUntil: "load" });
  await page.waitForTimeout(300);

  const perf = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const fcp = performance.getEntriesByType("paint").find((p) => p.name === "first-contentful-paint");
    return {
      domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd),
      loadEventMs: Math.round(nav.loadEventEnd),
      fcpMs: fcp ? Math.round(fcp.startTime) : null,
      transferBytes: nav.transferSize,
    };
  });

  const auditPages = ["index.html", "services.html", "portfolio.html", "about.html", "contact.html", "services/seo-optimization.html", "portfolio/datawithdeepankar.html"];
  const a11yResults = [];
  for (const rel of auditPages) {
    await page.goto(`${baseUrl}/${rel}`, { waitUntil: "domcontentloaded" });
    const check = await page.evaluate(() => ({
      h1Count: document.querySelectorAll("h1").length,
      missingAlt: Array.from(document.querySelectorAll("img")).filter((i) => !i.hasAttribute("alt")).length,
      unlabeledInputs: Array.from(document.querySelectorAll("input, select, textarea")).filter((el) => el.type !== "hidden" && (!el.id || !document.querySelector(`label[for="${el.id}"]`))).length,
      hasSkipLink: !!document.querySelector("a.skip-link"),
      hasLang: !!document.documentElement.getAttribute("lang"),
      titleLen: document.title.trim().length,
      metaDesc: document.querySelector('meta[name="description"]')?.getAttribute("content")?.trim().length || 0,
    }));
    a11yResults.push({ page: rel, ...check });
  }

  await page.goto(`${baseUrl}/index.html`, { waitUntil: "domcontentloaded" });
  await page.keyboard.press("Tab");
  const firstFocused = await page.evaluate(() => document.activeElement?.className || document.activeElement?.tagName);

  console.log(JSON.stringify({ perf, firstFocused, a11yResults }, null, 2));
} finally {
  await browser.close();
  server.close();
}
